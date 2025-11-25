import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import cors from "cors";
import { connectDB } from "./config/database.js";
import userRoutes from "./app/routes/userRoutes.js";
import messageRoutes from "./app/routes/messageRoutes.js";
import { initializeSocket } from "./app/socket/socketHandler.js";

const app = express();
const httpServer = createServer(app);
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Socket.IO - Configuración simple
const io = new Server(httpServer, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

// Exportar io para usarlo en otros módulos
export let socketIO = io;

// Inicializar Socket.IO
initializeSocket(io);

// Conectar a la base de datos
await connectDB();

app.get("/", (_req, res) => res.send("API Chat ✅"));

// Routes
app.use("/api", userRoutes);
app.use("/api", messageRoutes);

// 404 handler
app.use((req, res) => res.status(404).json({ error: "Ruta no encontrada" }));

// Error handler
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Error interno del servidor" });
});

// Usar httpServer en lugar de app
httpServer.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
  console.log(`Socket.IO listo para conexiones`);
});

