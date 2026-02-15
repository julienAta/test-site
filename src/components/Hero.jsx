export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white px-6">
      <div className="text-center max-w-3xl">
        <div className="mb-6 text-6xl">🚀</div>
        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
          Test Site
        </h1>
        <p className="text-xl md:text-2xl text-white/80 mb-10 leading-relaxed">
          A quick deployment test — scaffolded, pushed to GitHub, and deployed on Vercel. All from the living computer.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer"
            className="px-8 py-3 bg-white text-indigo-700 font-semibold rounded-full hover:bg-white/90 transition shadow-lg">
            GitHub Repo
          </a>
          <a href="#features"
            className="px-8 py-3 border-2 border-white/50 text-white font-semibold rounded-full hover:bg-white/10 transition">
            See Features ↓
          </a>
        </div>
      </div>
    </section>
  );
}
