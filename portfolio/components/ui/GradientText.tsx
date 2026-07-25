interface Props {
  children: React.ReactNode;
}

export default function GradientText({
  children,
}: Props) {
  return (
    <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
      {children}
    </span>
  );
}