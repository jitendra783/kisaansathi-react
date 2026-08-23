import FooterPageTemplate from "./FooterPageTemplate";
import { footerPageContent } from "./footerContent";

export default function WebInformationManagerPage() {
  return <FooterPageTemplate { ...footerPageContent["web-info-manager"] } />;
}
