import Image from "next/image";

// Build Docusaurus base URL from environment or sensible defaults.
function buildDocusaurusBaseUrl() {
  const url =
    process.env.NEXT_PUBLIC_DOCUSAURUS_URL ??
    (process.env.NODE_ENV === "development"
      ? "http://localhost:3000"
      : "https://shahabuddin135.github.io");

  const base =
    process.env.NEXT_PUBLIC_DOCUSAURUS_BASE ?? 
    "/physical-ai-humanoid-roboticsMake/";

  const trimmedUrl = url.replace(/\/+$/, "");
  const normalizedBase = base.startsWith("/") ? base : `/${base}`;
  const baseWithTrailing = normalizedBase.endsWith("/")
    ? normalizedBase
    : `${normalizedBase}/`;

  return `${trimmedUrl}${baseWithTrailing}`;
}

export default function Home() {
  const DOCUSAURUS_BASE_URL = buildDocusaurusBaseUrl();
  const DOCUSAURUS_COURSE_URL = `${DOCUSAURUS_BASE_URL}docs/introduction/overview`;

  return (
    <div className="relative min-h-screen overflow-hidden bg-linear-to-b from-zinc-50 to-white dark:from-black dark:to-zinc-900">
      {/* Ambient gradient orbs */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 -right-28 h-72 w-72 rounded-full bg-amber-400/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 left-1/3 h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl" />

      <main className="mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-6 py-24">
        {/* Brand row */}
        <div className="mb-6 flex items-center gap-3">
          <Image
            src="/globe.svg"
            alt="Logo"
            width={32}
            height={32}
            className="opacity-80 dark:invert"
            priority
          />
          <span className="text-sm tracking-wide text-zinc-600 dark:text-zinc-400">
            Physical AI Textbook
          </span>
        </div>

        {/* Hero */}
        <h1 className="text-center text-5xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-6xl">
          Build Robots That Think, Move, and Don’t Panic
        </h1>
        <p className="mt-5 max-w-3xl text-center text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          A 13‑week journey through ROS 2, digital twins, NVIDIA Isaac, and humanoid VLA.
          Learn fast, laugh sometimes, and ship something that actually moves.
        </p>

        {/* CTA */}
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <a
            href={DOCUSAURUS_COURSE_URL}
            className="group inline-flex h-12 items-center justify-center rounded-full bg-zinc-900 px-7 text-white shadow-sm transition hover:scale-[1.02] hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
            aria-label="Start reading the Physical AI textbook"
          >
            <span className="mr-2">Read the Book</span>
            <span className="transition group-hover:translate-x-0.5">→</span>
          </a>
          <a
            href={`${DOCUSAURUS_BASE_URL}docs/glossary`}
            className="inline-flex h-12 items-center justify-center rounded-full border border-zinc-300 px-7 text-zinc-800 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            Browse Topics
          </a>
        </div>

        {/* Trust badges */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs text-zinc-500 dark:text-zinc-400">
          <span className="rounded-full border border-zinc-300 px-3 py-1 dark:border-zinc-700">Free & Open Source</span>
          <span className="rounded-full border border-zinc-300 px-3 py-1 dark:border-zinc-700">Hands‑on Labs</span>
          <span className="rounded-full border border-zinc-300 px-3 py-1 dark:border-zinc-700">Humanoid‑Ready</span>
        </div>

        {/* Feature grid */}
        <div className="mt-12 grid w-full max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-zinc-200 bg-white/70 p-5 backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/60">
            <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">ROS 2 Fundamentals</h3>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Nodes, topics, services, actions—learn it right, use it everywhere.</p>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-white/70 p-5 backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/60">
            <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Digital Twins</h3>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Simulate first, deploy smarter: Gazebo, URDF, physics that behaves.</p>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-white/70 p-5 backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/60">
            <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">NVIDIA Isaac</h3>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Perception and manipulation at photoreal speeds. Close those Chrome tabs.</p>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-white/70 p-5 backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/60">
            <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Humanoid VLA</h3>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Vision‑Language‑Action for robots that understand, then act.</p>
          </div>
        </div>

        {/* Note */}
        <div className="mt-10 w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white/70 p-6 shadow-sm backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/60">
          <p className="text-center text-sm text-zinc-500 dark:text-zinc-400">
            Hosted on Docusaurus. Clicking the button opens the full course.
          </p>
        </div>
      </main>
    </div>
  );
}
