
import Image from "next/image";

export default function Home() {
  const articles = [
    {
      id: 1,
      title: "AI Revolution: Pakistan Launches National AI Policy",
      description: "Pakistan unveils its first AI policy to boost innovation and create 500,000 jobs by 2030.",
      image: "/ai-policy.jpg",
    },
    {
      id: 2,
      title: "Flood Warning: NDMA Issues High Alert",
      description: "NDMA warns of possible flash floods due to heavy monsoon rains starting next week.",
      image: "/flood-warning.jpg",
    },
    {
      id: 3,
      title: "Tech Boost: Google to Open AI Research Center in Pakistan",
      description: "Google announces the opening of its first AI research center in Pakistan to empower developers.",
      image: "/google-center.jpg",
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-md py-4">
        <div className="container mx-auto flex justify-between items-center px-4">
          <h1 className="text-2xl font-bold text-green-700">Pak Sada</h1>
          <p className="text-gray-600">AI-Powered News & Insights</p>
        </div>
      </header>

      {/* Articles */}
      <main className="container mx-auto px-4 py-8">
        <h2 className="text-xl font-semibold mb-6">Latest News</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((article) => (
            <div key={article.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
              <Image
                src={article.image}
                alt={article.title}
                width={500}
                height={300}
                className="object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold">{article.title}</h3>
                <p className="text-gray-600 text-sm mt-2">{article.description}</p>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-300 py-4 mt-8">
        <div className="container mx-auto text-center">
          <p>© 2025 Pak Sada. All Rights Reserved.</p>
          <p className="text-sm mt-1">Disclaimer: This platform repurposes public news content with AI enhancements.</p>
        </div>
      </footer>
    </div>
  );
}
