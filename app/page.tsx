const skills = ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS", "Git"];

const projects = [
  {
    title: "Job Tracker",
    desc: "Full-stack app to track internship applications, with login, status board and filters.",
    stack: "Next.js, Supabase, Tailwind",
    live: "https://job-tracker-ruby-one.vercel.app",
    repo: "https://github.com/anubhavbasnet/job-tracker",
  },
  {
    title: "Docs Q&A App",
    desc: "AI-powered chat over documentation. Coming soon.",
    stack: "React, Claude API",
    live: "#",
    repo: "#",
  },
  {
    title: "Project 3",
    desc: "Placeholder. Coming soon.",
    stack: "TBD",
    live: "#",
    repo: "#",
  },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16 text-zinc-100">
      {/* Hero */}
      <section className="mb-20">
        <p className="text-sm text-emerald-400">Hi, I&apos;m</p>
        <h1 className="mt-2 text-5xl font-bold">Anubhav Basnet</h1>
        <p className="mt-4 text-xl text-zinc-400">
          Front-end / Full-stack developer based in Kathmandu, Nepal.
        </p>
        <div className="mt-6 flex gap-3">
          <a href="mailto:anubhavbasnet006@gmail.com" className="rounded-full bg-emerald-500 px-5 py-2 font-medium text-black">
            Email me
          </a>
          <a href="https://github.com/anubhavbasnet" className="rounded-full border border-zinc-700 px-5 py-2">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/anubhav-basnet-b88851313/" className="rounded-full border border-zinc-700 px-5 py-2">
            LinkedIn
          </a>
        </div>
      </section>

      {/* About */}
      <section className="mb-20">
        <h2 className="mb-4 text-2xl font-semibold">About</h2>
        <p className="text-zinc-400">
          I&apos;m a BSc IT student learning modern web development. I like building clean, fast
          interfaces with React and Next.js, and I&apos;m looking for a remote front-end or
          full-stack internship.
        </p>
      </section>

      {/* Skills */}
      <section className="mb-20">
        <h2 className="mb-4 text-2xl font-semibold">Skills</h2>
        <div className="flex flex-wrap gap-2">
          {skills.map((s) => (
            <span key={s} className="rounded-md bg-zinc-800 px-3 py-1 text-sm">
              {s}
            </span>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="mb-20">
        <h2 className="mb-4 text-2xl font-semibold">Projects</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {projects.map((p) => (
            <div key={p.title} className="rounded-xl border border-zinc-800 p-5">
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-zinc-400">{p.desc}</p>
              <p className="mt-3 text-xs text-emerald-400">{p.stack}</p>
              <div className="mt-4 flex gap-4 text-sm">
                <a href={p.live} className="underline">Live</a>
                <a href={p.repo} className="underline">Code</a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section>
        <h2 className="mb-4 text-2xl font-semibold">Contact</h2>
        <a href="mailto:anubhavbasnet006@gmail.com" className="text-emerald-400 underline">
          anubhavbasnet006@gmail.com
        </a>
      </section>
    </main>
  );
}