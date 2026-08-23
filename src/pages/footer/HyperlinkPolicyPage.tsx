import FooterPageTemplate from "./FooterPageTemplate";
import { footerPageContent } from "./footerContent";

export default function HyperlinkPolicyPage() {
  return <FooterPageTemplate { ...footerPageContent["hyperlink-policy"] } />;
}
