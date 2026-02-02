"use client";

export default function Page() {
  return (
    <main className="scroll-smooth">

      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-50 bg-black/60 backdrop-blur">
        <ul className="flex justify-center gap-10 py-4 font-semibold text-sm tracking-wide">
          {["Home", "About", "Projects", "Music", "Contact"].map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className="hover:text-orange-400 transition"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* HERO */}
      <section
        id="home"
        className="min-h-screen flex flex-col justify-center items-center text-center bg-linear-to-br from-orange-600 via-pink-600 to-purple-700 animate-gradient"
      >
        <img
          src="/sajid.jpeg"
          alt="Profile"
          className="w-40 h-40 rounded-full border-4 border-white shadow-xl mb-6 animate-float"
        />

        <h1 className="text-5xl font-extrabold">
          Agentic AI Developer
        </h1>

        <p className="max-w-xl mt-4 text-lg opacity-90">
          Building intelligent, autonomous, futuristic AI-powered systems.
        </p>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="min-h-screen flex flex-col justify-center items-center px-6 bg-gray-900"
      >
        <h2 className="text-4xl font-bold mb-6 text-orange-400">
          About Me
        </h2>
        <p className="max-w-3xl text-center text-gray-300 leading-relaxed">
          I specialize in advanced AI automation, autonomous agents,
          workflow orchestration, and modern web technologies using
          Next.js, TypeScript, and Tailwind CSS.
        </p>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        className="min-h-screen bg-linear-to-r from-purple-900 to-black flex flex-col justify-center items-center"
      >
        <h2 className="text-4xl font-bold mb-10 text-pink-400">
          Projects
        </h2>

        <div className="grid md:grid-cols-3 gap-8 px-6">
          {["AI Agents", "Automation Systems", "Dashboards"].map((p) => (
            <div
              key={p}
              className="p-6 bg-black/60 rounded-xl border border-white/10 hover:scale-105 transition duration-300"
            >
              <h3 className="text-xl font-semibold mb-2">{p}</h3>
              <p className="text-sm text-gray-400">
                High-performance intelligent solutions with real-world impact.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* MUSIC / YOUTUBE */}
      <section
        id="music"
        className="min-h-screen flex flex-col justify-center items-center bg-black px-6"
      >
        <h2 className="text-4xl font-bold mb-8 text-green-400">
          Inspiration
        </h2>

        <div className="w-full max-w-3xl aspect-video rounded-xl overflow-hidden border border-white/10 shadow-lg">
          <iframe
            className="w-full h-full"
            src="https://www.youtube.com/embed/6G2HjYp5NQk"
            title="Indian Song"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>

        <p className="mt-4 text-gray-400 text-sm">
          Inspired by Indian cinema & music 🇮🇳
        </p>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="min-h-screen flex flex-col justify-center items-center bg-linear-to-br from-green-700 to-emerald-900"
      >
        <h2 className="text-4xl font-bold mb-6">Contact</h2>
        <p className="opacity-90">
          Email: yourname@email.com
        </p>
      </section>

      {/* FOOTER */}
      <footer className="py-6 text-center text-sm bg-black text-gray-500">
        © 2026 Professional Portfolio
      </footer>
    </main>
  );
}