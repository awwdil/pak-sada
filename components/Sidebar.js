import Link from "next/link";
import { articles } from "@/data/articles";

export default function Sidebar(){
  const aiPicks = [articles[0], articles[5]];
  const tags = ["#AI", "#Pakistan", "#TechNews", "#Climate", "#Policy", "#Startups"];

  return (
    <aside className="space-y-6">
      <section className="glass rounded-2xl p-5">
        <h3 className="text-lg font-semibold mb-3">AI Picks</h3>
        <div className="space-y-4">
          {aiPicks.map(a => (
            <Link key={a.slug} href={`/articles/${a.slug}`} className="group block">
              <div className="flex gap-3">
                <img src={a.image} alt={a.title} className="h-16 w-24 object-cover rounded-lg" />
                <div className="text-sm">
                  <div className="font-semibold group-hover:underline">{a.title}</div>
                  <div className="text-gray-500 line-clamp-2">{a.excerpt}</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="glass rounded-2xl p-5">
        <h3 className="text-lg font-semibold mb-3">Trending Topics</h3>
        <div className="flex flex-wrap gap-2">
          {tags.map(t => (
            <span key={t} className="px-3 py-1 rounded-full bg-brand/10 text-brand text-xs">{t}</span>
          ))}
        </div>
      </section>

      <section className="glass rounded-2xl p-5">
        <h3 className="text-lg font-semibold mb-2">Newsletter</h3>
        <p className="text-sm text-gray-600 mb-3">Get weekly AI & tech stories from Pakistan.</p>
        <form onSubmit={(e)=>e.preventDefault()} className="flex gap-2">
          <input type="email" required placeholder="you@email.com" className="flex-1 rounded-xl border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand" />
          <button className="px-4 py-2 rounded-xl bg-brand text-white font-medium hover:bg-brand-dark">Subscribe</button>
        </form>
        <p className="text-xs text-gray-500 mt-2">By subscribing you agree to our demo terms.</p>
      </section>
    </aside>
  );
}