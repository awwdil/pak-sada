import Layout from "@/components/Layout";
import SEO from "@/components/SEO";
import { articles, getArticleBySlug } from "@/data/articles";
import Link from "next/link";

export default function ArticlePage({ article }){
  return (
    <Layout>
      <SEO title={article.title} description={article.description} image={article.image} url={`https://paksada.vercel.app/articles/${article.slug}`} />
      <article className="container mt-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <img src={article.image} alt={article.title} className="w-full h-72 object-cover rounded-3xl shadow"/>
            <div className="mt-6">
              <div className="text-xs text-gray-500">{new Date(article.date).toLocaleDateString()} • {Math.max(3, Math.round(article.content.split(' ').length/180))} min read</div>
              <h1 className="text-3xl font-bold mt-1">{article.title}</h1>
              <div className="prose max-w-none mt-4 whitespace-pre-wrap">{article.content}</div>
              <div className="mt-8">
                {article.tags.map(t => <span key={t} className="mr-2 mb-2 inline-block px-3 py-1 rounded-full bg-brand/10 text-brand text-xs">{t}</span>)}
              </div>
              <div className="mt-8">
                <Link href="/" className="text-brand font-medium">← Back to Home</Link>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <div className="glass rounded-2xl p-5">
              <h3 className="font-semibold mb-3">Related</h3>
              <ul className="list-disc list-inside text-sm text-gray-700">
                {articles.filter(a=>a.slug!==article.slug).slice(0,3).map(r => (
                  <li key={r.slug}><Link href={`/articles/${r.slug}`} className="hover:underline">{r.title}</Link></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </article>
    </Layout>
  );
}

export async function getStaticPaths(){
  return {
    paths: articles.map(a => ({ params: { slug: a.slug } })),
    fallback: false
  };
}

export async function getStaticProps({ params }){
  const article = getArticleBySlug(params.slug);
  return { props: { article } };
}