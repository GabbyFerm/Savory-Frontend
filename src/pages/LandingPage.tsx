import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { BarChart3, BookOpen, Search } from "lucide-react";
import { usePageTitle } from "../hooks/usePageTitle";
import { useAuth } from "../context/AuthContext";
import LoginModal from "../components/auth/LoginModal";
import RegisterModal from "../components/auth/RegisterModal";
import Button from "../components/common/Button";
import LanguageButton from "../components/common/LanguageButton";
import Footer from "../components/layout/Footer";

// The names are used to find the texts in the language files
const FEATURES = [
  { icon: BookOpen, name: "allInOnePlace" },
  { icon: Search, name: "easyToFind" },
  { icon: BarChart3, name: "seeHowYouCook" },
] as const;

export default function LandingPage() {
  const { t } = useTranslation();
  usePageTitle(t("landing.tabTitle"));
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [loginOpen, setLoginOpen] = useState(false);
  const [registerOpen, setRegisterOpen] = useState(false);

  // Users who are already logged in go straight to the dashboard
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/dashboard");
    }
  }, [isAuthenticated, navigate]);

  if (isAuthenticated) return null;

  return (
    <div className="min-h-screen flex flex-col bg-page">
      <main>
        {/* The photo fills the right half on computers, and is above the text on phones */}
        <div className="grid lg:grid-cols-2 lg:min-h-[78vh] bg-darkTeal text-light">
          <img
            src="/landing.jpg"
            alt=""
            className="lg:order-last w-full h-64 sm:h-80 lg:h-full object-cover"
          />

          <div className="self-center w-full lg:max-w-[36rem] lg:ml-auto px-5 md:px-8 lg:pr-16 py-12">
            <div className="flex items-center justify-between gap-4">
              <p className="font-display text-4xl font-black italic">Savory</p>
              <LanguageButton className="flex items-center gap-2 py-2 font-medium hover:underline" />
            </div>
            <h1 className="font-display text-5xl md:text-6xl font-bold leading-[1.08] mt-8">
              {t("landing.title")}
            </h1>
            <p className="text-lg mt-5">{t("landing.intro")}</p>

            <div className="flex flex-wrap items-center gap-4 mt-9">
              <Button variant="accent" onClick={() => setRegisterOpen(true)}>
                {t("auth.signUp")}
              </Button>
              <button
                onClick={() => setLoginOpen(true)}
                className="font-semibold px-6 py-3 rounded-lg border border-light/70 hover:bg-light/10 transition-colors"
              >
                {t("auth.logIn")}
              </button>
            </div>
          </div>
        </div>

        <ul className="page-width grid md:grid-cols-3 gap-10 py-16">
          {FEATURES.map(({ icon: Icon, name }) => (
            <li key={name}>
              <Icon size={24} aria-hidden="true" className="text-darkTeal" />
              <h2 className="font-display text-2xl font-bold mt-3">{t(`landing.${name}.title`)}</h2>
              <p className="text-muted mt-2">{t(`landing.${name}.text`)}</p>
            </li>
          ))}
        </ul>
      </main>

      <Footer />

      {/* Modals */}
      <LoginModal
        isOpen={loginOpen}
        onClose={() => setLoginOpen(false)}
        onSwitchToRegister={() => {
          setLoginOpen(false);
          setRegisterOpen(true);
        }}
      />

      <RegisterModal
        isOpen={registerOpen}
        onClose={() => setRegisterOpen(false)}
        onSwitchToLogin={() => {
          setRegisterOpen(false);
          setLoginOpen(true);
        }}
      />
    </div>
  );
}
