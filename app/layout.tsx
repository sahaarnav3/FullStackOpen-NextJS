import "./globals.css"
import Navbar from "./component/Navbar";
import AuthSessionProvider from "./component/AuthSessionProvider";
import { NotificationProvider } from "./component/NotificationContext";
import Notification from "./component/Notification";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground" >
        <AuthSessionProvider>
          <NotificationProvider>
            <Navbar />
            <Notification />
            {children}
          </NotificationProvider>
        </AuthSessionProvider>
      </body>
    </html>
  );
}
