import FooterPageTemplate from "./FooterPageTemplate";
import { footerPageContent } from "./footerContent";

export default function AboutUsPage() {
  return <FooterPageTemplate { ...footerPageContent["about-us"] } />;
}
