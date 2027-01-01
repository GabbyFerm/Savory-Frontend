import { Link } from "react-router-dom";
import Navbar from "../common/Navbar";

interface HeaderProps {
  isAuthenticated: boolean;
  userName?: string;
  avatarColor?: string;
  onLogout: () => void;
}

export default function Header({ isAuthenticated, userName, avatarColor, onLogout }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 h-[var(--header-height)] bg-darkTeal text-light w-full">
      <div className="page-width h-full">
        <div className="flex items-center justify-between gap-4 h-full">
          {/* Logo */}
          <Link to={isAuthenticated ? "/dashboard" : "/"} className="max-w-full">
            <span className="font-display text-3xl font-black italic">Savory</span>
          </Link>

          {/* Navigation - only show when authenticated */}
          {isAuthenticated && (
            <Navbar userName={userName} avatarColor={avatarColor} onLogout={onLogout} />
          )}
        </div>
      </div>
    </header>
  );
}
