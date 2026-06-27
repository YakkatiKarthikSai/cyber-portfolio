import { ReactNode } from "react";

interface Props {
  title: string;
  subtitle?: string;
  icon?: ReactNode;
}

export default function SectionTitle({ title, subtitle, icon }: Props) {
  return (
    <div className="flex items-center justify-between mb-8">
      <div>
        <p className="text-cyan-400 uppercase tracking-[0.25em] text-xs">
          {subtitle}
        </p>

        <h2 className="text-3xl font-bold mt-2">{title}</h2>
      </div>

      {icon}
    </div>
  );
}
