import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x py-28 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">404</p>
      <h1 className="mt-3 text-3xl font-bold text-green-900">This page could not be found</h1>
      <p className="mt-3 text-muted">The page may have moved. Explore our Hajj 2027 packages instead.</p>
      <Link href="/hajj-packages-2027" className="mt-8 inline-block rounded-lg bg-green-700 px-6 py-3 text-sm font-semibold text-white hover:bg-green-800">
        View Hajj Packages
      </Link>
    </section>
  );
}
