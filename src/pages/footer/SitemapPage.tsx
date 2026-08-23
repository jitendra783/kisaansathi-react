import FooterPageTemplate from "./FooterPageTemplate";
import { footerPageContent } from "./footerContent";

export default function SitemapPage() {
  return <FooterPageTemplate { ...footerPageContent["sitemap"] } />;
}
