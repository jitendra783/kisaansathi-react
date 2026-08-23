import FooterPageTemplate from "./FooterPageTemplate";
import { footerPageContent } from "./footerContent";

export default function FaqPage() {
  return <FooterPageTemplate { ...footerPageContent["faq"] } />;
}
