import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="mt-auto border-t border-line text-sm text-muted">
      <div className="page-width py-6 flex flex-col sm:flex-row sm:justify-between gap-1">
        <p>© {t("layout.tagline")}</p>
        <p>{t("layout.builtBy")}</p>
      </div>
    </footer>
  );
}
