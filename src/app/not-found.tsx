import { asset } from "@/lib/site";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center p-6 text-center">
      <div>
        <p className="font-mono text-accent-ink">404</p>
        <h1 className="mt-2 text-4xl font-semibold">This page doesn&apos;t exist.</h1>
        <a href={asset("/")} className="btn btn-primary mt-8">Back home</a>
      </div>
    </main>
  );
}
