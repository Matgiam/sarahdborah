import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center">
      <div className="shell text-center">
        <p className="eyebrow">404</p>
        <h1 className="display-l mt-5">
          Cette page a quitté la scène.
          <span className="mt-3 block text-ink-3 italic">
            This page has left the stage.
          </span>
        </h1>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/fr"
            className="rounded-full bg-ink px-8 py-4 text-[0.8125rem] font-semibold tracking-[0.16em] text-cream uppercase transition-colors duration-500 hover:bg-terracotta"
          >
            Accueil
          </Link>
          <Link
            href="/en"
            className="rounded-full border border-ink/20 px-8 py-4 text-[0.8125rem] font-semibold tracking-[0.16em] text-ink uppercase transition-colors duration-500 hover:border-terracotta hover:text-terracotta"
          >
            Home
          </Link>
        </div>
      </div>
    </section>
  );
}
