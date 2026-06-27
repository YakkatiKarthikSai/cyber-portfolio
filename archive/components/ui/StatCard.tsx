import { LucideIcon } from "lucide-react";

interface Props {
  title: string;
  value: string;
  icon: LucideIcon;
  color: string;
}

export default function StatCard({ title, value, icon: Icon, color }: Props) {
  return (
    <div
      className="
      rounded-2xl
      border
      border-[#1B2A45]
      bg-[#101827]
      p-6
      "
    >
      <Icon className={color} size={34} />

      <p className="mt-6 text-xs uppercase tracking-[0.25em] text-slate-500">
        {title}
      </p>

      <h3 className="mt-3 text-4xl font-bold">{value}</h3>
    </div>
  );
}
