import FooterPageTemplate from "./FooterPageTemplate";
import { footerPageContent } from "./footerContent";

export default function ContingencyPlanPage() {
  return <FooterPageTemplate { ...footerPageContent["contingency-plan"] } />;
}
