import "@/app/globals.css";
import { getPortfolio } from "@/content/server";
import { PortfolioProvider } from "@/content/PortfolioProvider";
import PortfolioChrome from "@/content/PortfolioChrome";

export async function generateMetadata() {
  const { seo } = await getPortfolio();
  return {
    title: seo.title,
    description: seo.description,
    ...(seo.imageUrl ? { openGraph: { images: [seo.imageUrl] }, twitter: { card: "summary_large_image", images: [seo.imageUrl] } } : {}),
  };
}

export default async function PortfolioLayout({ children }) {
  const content = await getPortfolio();
  return (
    <html lang="en">
      <body>
        <PortfolioProvider content={content}>
          <PortfolioChrome>{children}</PortfolioChrome>
        </PortfolioProvider>
      </body>
    </html>
  );
}
