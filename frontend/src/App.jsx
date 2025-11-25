import { AppRouter } from './router/AppRouter.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { SocketProvider } from './context/SocketContext.jsx';
import { ChatProvider } from './context/ChatContext.jsx';
import { PrivateChatProvider } from './context/PrivateChatContext.jsx';

export default function App() {
  return (
    <AuthProvider>
      <SocketProvider>
        <ChatProvider>
          <PrivateChatProvider>
            <AppRouter />
          </PrivateChatProvider>
        </ChatProvider>
      </SocketProvider>
    </AuthProvider>
  );
}
