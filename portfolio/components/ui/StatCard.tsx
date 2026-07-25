interface Props {
  title: string;
  value: string;
}

export default function StatCard({ title, value }: Props) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6 text-center hover:border-blue-500 transition">
      <h2 className="text-3xl font-bold text-blue-400">
        {value}
      </h2>

      <p className="text-gray-400 mt-2">
        {title}
      </p>
    </div>
  );
}