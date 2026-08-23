import FooterPageTemplate from "./FooterPageTemplate";
import { footerPageContent } from "./footerContent";

export default function ManualPage() {
  return <FooterPageTemplate { ...footerPageContent["manual"] } />;
}
