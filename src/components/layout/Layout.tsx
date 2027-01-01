import type { ReactNode } from "react";
import { useAuth } from "../../context/AuthContext";
import Header from "./Header";
import Footer from "./Footer";

interface LayoutProps {
  children: ReactNode;
}

/** The header and footer around a page. It gets the user itself, so the pages don't have to */
export default function Layout({ children }: LayoutProps) {
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-light">
      <Header
        isAuthenticated={isAuthenticated}
        userName={user?.userName}
        avatarColor={user?.avatarColor}
        onLogout={logout}
      />

      <main className="flex-grow">{children}</main>

      <Footer />
    </div>
  );
}
