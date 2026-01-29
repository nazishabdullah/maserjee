import Image from "next/image";

export default function Page() {
  return (
    <main className="max-w-6xl mx-auto px-4 space-y-32 py-24">

      {/* HOME */}
      <section id="home">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Nazish Abdullah
        </h1>
        <p className="text-zinc-600 max-w-xl mb-6">
          Frontend Developer building clean, modern, and elegant web interfaces.
        </p>
        <a
          href="#projects"
          className="inline-block bg-zinc-900 text-white px-6 py-3 rounded-lg hover:bg-zinc-700 transition"
        >
          View My Work
        </a>
      </section>

      {/* ABOUT */}
      <section id="about" className="space-y-10">
        <h2 className="text-3xl font-semibold">About Me</h2>

        <figure className="md:flex bg-slate-100 rounded-xl overflow-hidden">
          <Image
            src="/ali.jpg"
            alt="Nazish Abdullah"
            width={180}
            height={180}
            className="rounded-full md:rounded-none mx-auto"
          />
          <div className="p-6 text-center md:text-left space-y-4">
            <p className="text-lg font-medium">
              “I focus on building simple, scalable, and elegant user experiences.”
            </p>
            <figcaption className="font-medium">
              <div className="text-sky-500">Nazish Abdullah</div>
              <div className="text-slate-500 text-sm">
                Frontend Developer
              </div>
            </figcaption>
          </div>
        </figure>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="font-medium mb-2">Skills</h3>
            <ul className="text-zinc-600 space-y-1">
              <li>Next.js</li>
              <li>React</li>
              <li>TypeScript</li>
              <li>Tailwind CSS</li>
            </ul>
          </div>
          <div>
            <h3 className="font-medium mb-2">Experience</h3>
            <p className="text-zinc-600">
              Building modern frontend applications with clean UI and performance in mind.
            </p>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="space-y-10">
        <h2 className="text-3xl font-semibold">Projects</h2>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="border rounded-xl p-6 hover:shadow-md transition">
            <h3 className="font-semibold mb-2">Portfolio Website</h3>
            <p className="text-sm text-zinc-600 mb-4">
              A minimal portfolio built with Next.js and Tailwind CSS.
            </p>
            <div className="flex gap-2 text-xs">
              <span className="bg-zinc-100 px-3 py-1 rounded-full">Next.js</span>
              <span className="bg-zinc-100 px-3 py-1 rounded-full">Tailwind</span>
            </div>
          </div>

          <div className="border rounded-xl p-6 hover:shadow-md transition">
            <h3 className="font-semibold mb-2">Dashboard UI</h3>
            <p className="text-sm text-zinc-600 mb-4">
              Responsive dashboard interface with clean design.
            </p>
            <div className="flex gap-2 text-xs">
              <span className="bg-zinc-100 px-3 py-1 rounded-full">React</span>
              <span className="bg-zinc-100 px-3 py-1 rounded-full">UI Design</span>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="space-y-6">
        <h2 className="text-3xl font-semibold">Contact</h2>

        <form className="max-w-md space-y-4">
          <input className="w-full border rounded-lg px-4 py-2" placeholder="Name" />
          <input className="w-full border rounded-lg px-4 py-2" placeholder="Email" />
          <textarea
            className="w-full border rounded-lg px-4 py-2"
            rows={4}
            placeholder="Message"
          />
          <button className="bg-zinc-900 text-white px-6 py-2 rounded-lg hover:bg-zinc-700 transition">
            Send Message
          </button>
        </form>

        <div className="text-sm text-zinc-600">
          <a href="#" className="mr-4 hover:text-zinc-900">GitHub</a>
          <a href="#" className="hover:text-zinc-900">LinkedIn</a>
        </div>
      </section>

    </main>
  );
}
