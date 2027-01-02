import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Home, PlusCircle, BookOpen, LogOut, Menu, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import Avatar from "./Avatar";
import LanguageButton from "./LanguageButton";

interface NavbarProps {
  userName?: string;
  avatarColor?: string;
  onLogout: () => void;
}

export default function Navbar({ userName, avatarColor = "#FBD180", onLogout }: NavbarProps) {
  const { t } = useTranslation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Closes the phone menu and goes back to the button that opened it
  const closeMenu = () => {
    setMobileOpen(false);
    menuButtonRef.current?.focus();
  };

  // The Escape key closes the phone menu
  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  // Also closes the menu when the Tab key leaves it
  const handleBlur = (event: React.FocusEvent<HTMLDivElement>) => {
    const nextElement = event.relatedTarget;
    if (nextElement && !event.currentTarget.contains(nextElement)) setMobileOpen(false);
  };

  // The icon is before the text. The line below shows which page you are on
  const navItemClass =
    "flex items-center gap-2 py-1.5 text-[0.9375rem] font-medium text-light border-b-2 transition-colors";

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `${navItemClass} ${isActive ? "border-secondary" : "border-transparent hover:border-light/50"}`;

  const mobileNavLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
      isActive ? "bg-light/10 text-secondary font-semibold" : "text-light hover:bg-light/10"
    }`;

  const mobileButtonClass =
    "flex items-center gap-3 px-4 py-3 rounded-lg text-light hover:bg-light/10 transition-colors w-full";

  // A ring around the user circle shows that it can be clicked
  const avatarLinkClass = "rounded-full ring-light hover:ring-2 focus-visible:ring-2 transition";

  return (
    <div className="relative" onBlur={handleBlur}>
      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center gap-5 lg:gap-8">
        <NavLink to="/dashboard" className={navLinkClass}>
          <Home size={18} aria-hidden="true" />
          {t("menu.dashboard")}
        </NavLink>

        <NavLink to="/create-recipe" className={navLinkClass}>
          <PlusCircle size={18} aria-hidden="true" />
          {t("menu.newRecipe")}
        </NavLink>

        <NavLink to="/my-recipes" className={navLinkClass}>
          <BookOpen size={18} aria-hidden="true" />
          {t("menu.myRecipes")}
        </NavLink>

        <button
          onClick={onLogout}
          className={`${navItemClass} border-transparent hover:border-light/50`}
        >
          <LogOut size={18} aria-hidden="true" />
          {t("menu.logOut")}
        </button>

        {/* Only the icon is shown on small computers and tablets, where the menu has little room */}
        <LanguageButton
          className={`${navItemClass} border-transparent hover:border-light/50`}
          textClassName="sr-only lg:not-sr-only"
        />

        {userName && (
          <Link to="/my-profile" className={avatarLinkClass}>
            <Avatar userName={userName} avatarColor={avatarColor} size="md" />
            <span className="sr-only">{t("menu.myProfile")}</span>
          </Link>
        )}
      </nav>

      {/* Mobile: Hamburger Button */}
      <div className="md:hidden flex items-center gap-3">
        {/* User Avatar on Mobile */}
        {userName && (
          <Link to="/my-profile" className={avatarLinkClass}>
            <Avatar userName={userName} avatarColor={avatarColor} size="sm" />
            <span className="sr-only">{t("menu.myProfile")}</span>
          </Link>
        )}

        {/* Hamburger Menu Button */}
        <button
          ref={menuButtonRef}
          aria-label={t("menu.menu")}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 rounded-lg text-light hover:bg-light/10 transition-colors"
        >
          <Menu size={24} />
        </button>
      </div>

      {/* Mobile Menu Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-ink/50 z-40 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile Menu Panel. "invisible" also keeps the Tab key out of it when it is closed */}
      <nav
        id="mobile-menu"
        className={`
          fixed right-5 top-[var(--header-height)] w-72 max-h-[calc(100dvh-var(--header-height))] overflow-y-auto bg-darkTeal shadow-2xl rounded-lg 
          transform transition-all duration-300 ease-in-out z-50 md:hidden
          ${mobileOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0 invisible"}
        `}
      >
        <div className="p-4 space-y-2">
          {/* Close Button */}
          <div className="flex justify-end mb-2">
            <button
              onClick={closeMenu}
              className="p-2 rounded-lg text-light hover:bg-light/10 transition-colors"
              aria-label={t("menu.closeMenu")}
            >
              <X size={20} />
            </button>
          </div>

          {/* User Info Section */}
          {userName && (
            <Link
              to="/my-profile"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 px-4 py-3 mb-2 rounded-lg hover:bg-light/10 transition-colors"
            >
              <Avatar userName={userName} avatarColor={avatarColor} size="lg" />
              <div>
                <div className="text-light font-semibold">{userName}</div>
                <div className="text-light text-xs">{t("menu.myProfile")}</div>
              </div>
            </Link>
          )}

          {/* Navigation Links */}
          <NavLink
            to="/dashboard"
            className={mobileNavLinkClass}
            onClick={() => setMobileOpen(false)}
          >
            <Home size={20} />
            <span>{t("menu.dashboard")}</span>
          </NavLink>

          <NavLink
            to="/create-recipe"
            className={mobileNavLinkClass}
            onClick={() => setMobileOpen(false)}
          >
            <PlusCircle size={20} />
            <span>{t("menu.newRecipe")}</span>
          </NavLink>

          <NavLink
            to="/my-recipes"
            className={mobileNavLinkClass}
            onClick={() => setMobileOpen(false)}
          >
            <BookOpen size={20} />
            <span>{t("menu.myRecipes")}</span>
          </NavLink>

          {/* Divider */}
          <div className="border-t border-light/20 my-2"></div>

          <LanguageButton className={mobileButtonClass} iconSize={20} />

          {/* Logout Button */}
          <button
            onClick={() => {
              onLogout();
              setMobileOpen(false);
            }}
            className={mobileButtonClass}
          >
            <LogOut size={20} />
            <span>{t("menu.logOut")}</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
