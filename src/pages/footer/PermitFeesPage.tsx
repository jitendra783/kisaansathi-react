import FooterPageTemplate from "./FooterPageTemplate";
import { footerPageContent } from "./footerContent";

export default function PermitFeesPage() {
  return <FooterPageTemplate { ...footerPageContent["permit-fees"] } />;
}
