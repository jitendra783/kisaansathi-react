
import "./FooterPage.css";

interface FooterPageTemplateProps {
  title: string;
  sections: string[];
}

export default function FooterPageTemplate({ title, sections }: FooterPageTemplateProps) {
  return (
    <div className="footer-page">
      <div className="footer-page__container">
        <h1>{title}</h1>
        {sections.map((section, index) => (
          <p key={`${title}-${index}`}>{section}</p>
        ))}
      </div>
    </div>
  );
}
