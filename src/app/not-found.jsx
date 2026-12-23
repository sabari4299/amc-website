import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] flex-col items-start justify-center bg-night">
      <div className="wrap">
        <p className="text-sm font-medium uppercase tracking-widest text-mute">Error 404</p>
        <h1 className="mt-4 text-5xl font-medium tracking-tight sm:text-7xl">Page not found.</h1>
        <p className="mt-5 max-w-md text-lg text-mute">
          The page you are looking for does not exist or has moved.
        </p>
        <Link href="/" className="btn btn-light mt-10">
          Back to home
        </Link>
      </div>
    </section>
  );
}
