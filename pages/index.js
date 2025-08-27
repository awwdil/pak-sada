import Layout from "@/components/Layout";
import Sidebar from "@/components/Sidebar";
import ArticleCard from "@/components/ArticleCard";
import SEO from "@/components/SEO";
import { articles } from "@/data/articles";

export default function Home(){
  const hero = articles[0];
  const rest = articles;

  return (
    <Layout>
      <SEO title="Home" description="Premium, minimal news for Pakistan — tech, climate, policy, and innovation." image={hero.image} />
      <section className="container mt-6">
        {/* Hero */}
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="rounded-3xl overflow-hidden relative shadow-lg">
              <img src={hero.image} alt={hero.title} className="h-[360px] w-full object-cover"/>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              <div className="absolute bottom-0 p-6 text-white">
                <div className="text-xs opacity-90">{new Date(hero.date).toLocaleDateString()}</div>
                <h1 className="text-2xl sm:text-3xl font-bold drop-shadow">{hero.title}</h1>
                <p className="max-w-2xl mt-2 opacity-95">{hero.description}</p>
                <a href={`/articles/${hero.slug}`} className="inline-block mt-3 px-4 py-2 rounded-xl bg-white/90 text-gray-900 font-medium backdrop-blur hover:bg-white">Read More</a>
              </div>
            </div>
          </div>
          <div>
            <Sidebar />
          </div>
        </div>

        {/* Grid */}
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map(a => <ArticleCard key={a.slug} article={a} />)}
        </div>
      </section>
    </Layout>
  );
}