import Link from "next/link";

export default function Layout({ children }){
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50">
        <div className="glass">
          <div className="container py-3 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-brand to-brand-dark shadow" />
              <span className="text-xl font-bold tracking-tight">Pak Sada</span>
            </Link>
            <nav className="hidden md:flex gap-6 text-sm font-medium">
              <Link href="/">Home</Link>
              <Link href="/#ai">AI</Link>
              <Link href="/#tech">Tech</Link>
              <Link href="/#climate">Climate</Link>
              <a href="mailto:hello@paksada.news">Contact</a>
            </nav>
          </div>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="mt-16">
        <div className="container">
          <div className="glass rounded-2xl p-8">
            <div className="grid md:grid-cols-3 gap-8 text-sm">
              <div>
                <h3 className="font-semibold mb-2">About</h3>
                <p>Pak Sada is a clean, modern, AI‑assisted news portal covering Pakistan’s tech, policy, and climate stories.</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Disclaimer</h3>
                <p>Sample content for demo purposes. Headlines and images are illustrative.</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Follow</h3>
                <div className="flex gap-3">
                  <a href="#" aria-label="Twitter" className="hover:underline">Twitter</a>
                  <a href="#" aria-label="Facebook" className="hover:underline">Facebook</a>
                  <a href="#" aria-label="YouTube" className="hover:underline">YouTube</a>
                </div>
              </div>
            </div>
            <div className="border-t mt-6 pt-4 text-xs text-gray-500">
              © {new Date().getFullYear()} Pak Sada. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}