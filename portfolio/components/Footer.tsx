export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black py-8">
      <div className="mx-auto max-w-7xl px-6 text-center">

        <p className="text-gray-400">
          © {new Date().getFullYear()} Kunwar Nitin Singh
        </p>

        <p className="mt-2 text-sm text-gray-500">
          Designed & Developed with ❤️ using Next.js & Tailwind CSS
        </p>

      </div>
    </footer>
  );
}