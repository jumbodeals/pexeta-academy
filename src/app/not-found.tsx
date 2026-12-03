import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-20 text-center">
      <h1 className="text-3xl font-extrabold">Page not found</h1>
      <p className="mt-3 text-muted">The page you are looking for doesn&rsquo;t exist or has moved.</p>
      <Link href="/" className="mt-6 inline-block text-brand underline">Go to the home page</Link>
    </div>
  );
}
