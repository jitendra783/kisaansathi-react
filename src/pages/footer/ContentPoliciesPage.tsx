import FooterPageTemplate from "./FooterPageTemplate";
import { footerPageContent } from "./footerContent";

export default function ContentPoliciesPage() {
  return <FooterPageTemplate { ...footerPageContent["content-policies"] } />;
}
