import Head from "next/head";

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
}

const SEO = ({ title, description, image, url }: SEOProps) => {
  const siteTitle = title
    ? `${title} | ChefGenie`
    : "ChefGenie - Your AI Kitchen Companion";
  const siteDescription =
    description ||
    "The AI-powered app that helps you cook better, find recipes, and manage ingredients.";
  const siteImage = image || "/images/og-image.png";
  const siteUrl = url || "https://chefgenie.app";

  return (
    <Head>
      <title>{siteTitle}</title>
      <meta name="description" content={siteDescription} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={siteTitle} />
      <meta property="og:description" content={siteDescription} />
      <meta property="og:image" content={siteImage} />
      <meta property="og:url" content={siteUrl} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={siteTitle} />
      <meta name="twitter:description" content={siteDescription} />
      <meta name="twitter:image" content={siteImage} />
      <link rel="icon" href="/favicon.ico" />
    </Head>
  );
};

export default SEO;
