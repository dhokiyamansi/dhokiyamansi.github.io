import Link from "next/link";

export default function NotFound() {
  return (
    <main id="content" className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-6">
      <p className="font-mono text-sm text-soft">
        <span className="text-accent">~/mansi</span> $ cd this-page
      </p>
      <p className="mt-2 font-mono text-sm text-faint">bash: cd: this-page: No such file or directory</p>
      <h1 className="mt-8 font-serif text-5xl leading-tight">This page doesn’t exist.</h1>
      <p className="mt-4 text-ink/80">The link may be old, or the URL may have a typo.</p>
      <div className="mt-8 flex flex-wrap gap-3 font-mono text-xs uppercase tracking-wider">
        <Link href="/" className="rounded-full bg-ink px-4 py-2 text-paper hover:bg-accent hover:text-accent-ink">
          ← Home
        </Link>
        <Link href="/hrms/" className="rounded-full border border-rule px-4 py-2 hover:border-ink">
          HRMS case study
        </Link>
      </div>
    </main>
  );
}
