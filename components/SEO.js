import Head from "next/head";

export default function SEO({ title, description, image, url }){
  const metaTitle = title ? `${title} | Pak Sada` : "Pak Sada — Clean, Modern, AI‑Powered News";
  const metaDesc = description || "Premium, minimal news for Pakistan — tech, climate, policy, and innovation.";
  const metaImage = image || "/articles/pakistan-national-ai-policy.jpg";
  const metaUrl = url || "https://www.example.com/";
  return (
    <Head>
      <title>{metaTitle}</title>
      <meta name="description" content={metaDesc} />
      <meta property="og:title" content={metaTitle} />
      <meta property="og:description" content={metaDesc} />
      <meta property="og:image" content={metaImage} />
      <meta property="og:type" content="article" />
      <meta property="og:url" content={metaUrl} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={metaTitle} />
      <meta name="twitter:description" content={metaDesc} />
      <meta name="twitter:image" content={metaImage} />
      <link rel="icon" href="/favicon.ico" />
    </Head>
  );
}