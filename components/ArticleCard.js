import Link from "next/link";

export default function ArticleCard({ article }){
  return (
    <Link href={`/articles/${article.slug}`} className="group block">
      <div className="rounded-2xl overflow-hidden shadow hover:shadow-lg transition-shadow bg-white">
        <img src={article.image} alt={article.title} className="h-48 w-full object-cover"/>
        <div className="p-4">
          <div className="text-xs text-gray-500">{new Date(article.date).toLocaleDateString()}</div>
          <h3 className="mt-1 font-semibold group-hover:underline">{article.title}</h3>
          <p className="text-sm text-gray-600 line-clamp-3 mt-1">{article.excerpt}</p>
          <span className="inline-block mt-3 text-sm text-brand font-medium">Read more →</span>
        </div>
      </div>
    </Link>
  );
}