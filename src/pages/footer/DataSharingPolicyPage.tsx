import FooterPageTemplate from "./FooterPageTemplate";
import { footerPageContent } from "./footerContent";

export default function DataSharingPolicyPage() {
  return <FooterPageTemplate { ...footerPageContent["data-sharing"] } />;
}
