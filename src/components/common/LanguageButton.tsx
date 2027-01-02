import { Globe } from "lucide-react";
import { useTranslation } from "react-i18next";
import { changeLanguage, type Language } from "../../i18n";

interface LanguageButtonProps {
  className?: string;
  iconSize?: number;
  /** Styles for the text, for example to hide it where there is little room */
  textClassName?: string;
}

/** Switches between English and Swedish. It shows the name of the language you switch to */
export default function LanguageButton({
  className = "",
  iconSize = 18,
  textClassName = "",
}: LanguageButtonProps) {
  const { t, i18n } = useTranslation();
  const otherLanguage: Language = i18n.language === "sv" ? "en" : "sv";

  return (
    <button type="button" onClick={() => changeLanguage(otherLanguage)} className={className}>
      <Globe size={iconSize} aria-hidden="true" />
      {/* lang makes a screen reader say the name with the right pronunciation */}
      <span lang={otherLanguage} className={textClassName}>
        {t("language.switchTo")}
      </span>
    </button>
  );
}
