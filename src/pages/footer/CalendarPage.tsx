import FooterPageTemplate from "./FooterPageTemplate";
import { footerPageContent } from "./footerContent";

export default function CalendarPage() {
  return <FooterPageTemplate { ...footerPageContent["calendar"] } />;
}
