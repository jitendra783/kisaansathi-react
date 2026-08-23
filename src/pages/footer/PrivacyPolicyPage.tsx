import FooterPageTemplate from "./FooterPageTemplate";
import { footerPageContent } from "./footerContent";

export default function PrivacyPolicyPage() {
  return <FooterPageTemplate { ...footerPageContent["privacy"] } />;
}
