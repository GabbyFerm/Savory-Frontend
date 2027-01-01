import { useNavigate } from "react-router-dom";
import Navbar from "../common/Navbar";

interface HeaderProps {
  isAuthenticated: boolean;
  userName?: string;
  avatarColor?: string;
  onLogout: () => void;
}

export default function Header({ isAuthenticated, userName, avatarColor, onLogout }: HeaderProps) {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-30 h-[var(--header-height)] bg-darkTeal text-light w-full border-b border-light/30">
      <div className="container mx-auto px-4 h-full">
        <div className="flex items-center justify-between gap-4 h-full">
          {/* Logo */}
          <div
            onClick={() => navigate(isAuthenticated ? "/dashboard" : "/")}
            className="cursor-pointer max-w-full"
          >
            <h1 className="font-display text-4xl md:text-5xl font-black italic">Savory</h1>
            <p className="hidden md:block text-xs pt-1">Your personal Recipe Manager</p>
          </div>

          {/* Navigation - only show when authenticated */}
          {isAuthenticated && (
            <Navbar userName={userName} avatarColor={avatarColor} onLogout={onLogout} />
          )}
        </div>
      </div>
    </header>
  );
}
