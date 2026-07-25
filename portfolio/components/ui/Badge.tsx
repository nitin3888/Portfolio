interface Props {
  text: string;
}

export default function Badge({ text }: Props) {
  return (
    <span className="rounded-full border border-blue-500/40 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
      {text}
    </span>
  );
}