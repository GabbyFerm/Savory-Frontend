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
      {/* Only shows when you reach it with the Tab key. Jumps past the menu */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-secondary focus:text-dark focus:font-semibold focus:px-4 focus:py-2 focus:rounded-lg"
      >
        Skip to content
      </a>

      <Header
        isAuthenticated={isAuthenticated}
        userName={user?.userName}
        avatarColor={user?.avatarColor}
        onLogout={logout}
      />

      <main id="main-content" tabIndex={-1} className="flex-grow focus:outline-none">
        {children}
      </main>

      <Footer />
    </div>
  );
}
