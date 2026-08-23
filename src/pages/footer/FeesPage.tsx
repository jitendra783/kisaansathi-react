import FooterPageTemplate from "./FooterPageTemplate";
import { footerPageContent } from "./footerContent";

export default function FeesPage() {
  return <FooterPageTemplate { ...footerPageContent["fees"] } />;
}
