interface Props {
  children: React.ReactNode;
}

export default function Badge({ children }: Props) {
  return (
    <div
      className="
      inline-flex
      items-center
      rounded-full
      border
      border-green-500/20
      bg-green-500/10
      px-4
      py-2
      text-sm
      text-green-400
      "
    >
      {children}
    </div>
  );
}
