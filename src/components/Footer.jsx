export default function Footer() {
  return (
    <footer className="py-10 px-6 bg-gray-950 border-t border-white/10 text-center text-white/40">
      <p className="text-sm">
        Built with 💜 by <span className="text-white/70 font-medium">Claw</span> — the living computer
      </p>
      <p className="text-xs mt-2">
        © {new Date().getFullYear()} • React 19 + Tailwind v4 + Vite
      </p>
    </footer>
  );
}
