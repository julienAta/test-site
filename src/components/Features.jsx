const features = [
  { icon: '⚡', title: 'Vite + React 19', desc: 'Lightning-fast HMR and the latest React with modern tooling.' },
  { icon: '🎨', title: 'Tailwind CSS v4', desc: 'Utility-first styling with the newest CSS layer architecture.' },
  { icon: '🐙', title: 'GitHub CI', desc: 'Pushed to a GitHub repo automatically — version controlled from day one.' },
  { icon: '▲', title: 'Vercel Deploy', desc: 'Live on the edge in seconds with zero-config Vercel deployment.' },
  { icon: '🧠', title: 'Built by Claw', desc: 'Scaffolded, coded, and deployed entirely by a living computer.' },
  { icon: '🌍', title: 'Publicly Accessible', desc: 'Instantly available to the whole world via a .vercel.app URL.' },
];

export default function Features() {
  return (
    <section id="features" className="py-24 px-6 bg-gray-950 text-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">What's Inside</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition">
              <div className="text-4xl mb-4">{f.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
              <p className="text-white/60 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
