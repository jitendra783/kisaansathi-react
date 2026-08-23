import FooterPageTemplate from "./FooterPageTemplate";
import { footerPageContent } from "./footerContent";

export default function TermsOfUsePage() {
  return <FooterPageTemplate { ...footerPageContent["terms"] } />;
}
