import FooterPageTemplate from "./FooterPageTemplate";
import { footerPageContent } from "./footerContent";

export default function ActRulesPoliciesPage() {
  return <FooterPageTemplate { ...footerPageContent["act-rules-policies"] } />;
}
