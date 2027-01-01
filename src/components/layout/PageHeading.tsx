import { usePageTitle } from "../../hooks/usePageTitle";

interface PageHeadingProps {
  title: string;
  subtitle?: string;
}

export default function PageHeading({ title, subtitle }: PageHeadingProps) {
  usePageTitle(title);

  return (
    <div className="bg-darkTeal py-8 mb-8">
      <div className="container mx-auto px-4 text-center">
        <h1 className="font-display text-4xl font-bold text-light italic">{title}</h1>
        {subtitle && <p className="text-light mt-2">{subtitle}</p>}
      </div>
    </div>
  );
}
