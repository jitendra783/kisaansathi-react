import FooterPageTemplate from "./FooterPageTemplate";
import { footerPageContent } from "./footerContent";

export default function WebsitePoliciesPage() {
  return <FooterPageTemplate { ...footerPageContent["website-policies"] } />;
}
