import FooterPageTemplate from "./FooterPageTemplate";
import { footerPageContent } from "./footerContent";

export default function HomologationPage() {
  return <FooterPageTemplate { ...footerPageContent["homologation"] } />;
}
