import { useState, useRef, useEffect } from "react";
import "./ChatAssistant.css";
import { FiArrowRight } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

type ChatMessage = {
 id: number;
 sender: "user" | "bot";
 text: string;
 quickActions?: string[];
 cta?: { label: string; route: string }[];
};

export default function ChatAssistant() {
 const { t } = useLanguage();
 const navigate = useNavigate();
 const [open, setOpen] = useState(false);
 const [input, setInput] = useState("");
 const [chatLog, setChatLog] = useState<ChatMessage[]>([]);
 const messagesEndRef = useRef<HTMLDivElement | null>(null);
 const nextMessageId = useRef(1);

 const quickActions = [
   { label: t("nav.community"), route: "/social" },
   { label: t("nav.weather"), route: "/weather" },
   { label: t("common.mandiBhav"), route: "/mandi" },
   { label: t("nav.schemes"), route: "/schemes" },
   { label: t("common.advisors"), route: "/advisors" },
   { label: "Fasal ki bimari", route: "/advisors" },
   { label: "Fertilizer ka samay", route: "/soilhealth" },
   { label: "Irrigation tips", route: "/weather" },
   { label: "Subsidy ki eligibility", route: "/schemes" },
   { label: "Mandi mein bechne ke tips", route: "/mandi" },
 ];

 const addMessage = (
   sender: "user" | "bot",
   text: string,
   quickActionLabels?: string[],
   actionButtons?: { label: string; route: string }[]
 ) => {
   setChatLog((prev) => [
     ...prev,
     {
       id: nextMessageId.current++,
       sender,
       text,
       quickActions: quickActionLabels && quickActionLabels.length > 0 ? quickActionLabels : undefined,
       cta: actionButtons && actionButtons.length > 0 ? actionButtons : undefined,
     },
   ]);
 };

 useEffect(() => {
   messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
 }, [chatLog]);

 useEffect(() => {
   if (open && chatLog.length === 0) {
     addMessage(
       "bot",
       "Namaste! Main weather, mandi prices, schemes, soil health, fasal ki bimari, fertilizer ka samay, irrigation tips, subsidy ki eligibility, aur mandi mein bechne ke tips mein madad kar sakta hoon.",
       quickActions.map((action) => action.label)
     );
   }
 }, [open, chatLog.length]);

 const getQuickAction = (value: string) => {
   const normalized = value.toLowerCase();

   if (["community", "social", "farmers", "group"].some((term) => normalized.includes(term))) {
     return { label: t("nav.community"), route: "/social" };
   }

   if (["weather", "rain", "temperature", "forecast"].some((term) => normalized.includes(term))) {
     return { label: t("nav.weather"), route: "/weather" };
   }

   if (["mandi", "price", "bhav", "crop price", "selling tips", "bechne"].some((term) => normalized.includes(term))) {
     return { label: /selling|tips|bechne/i.test(value) ? "Mandi mein bechne ke tips" : t("common.mandiBhav"), route: "/mandi" };
   }

   if (["scheme", "subsidy", "benefit", "government", "eligibility", "hai"].some((term) => normalized.includes(term))) {
     return { label: /eligibility|eligible|haq/i.test(value) ? "Subsidy ki eligibility" : t("nav.schemes"), route: "/schemes" };
   }

   if (["soil", "soil health", "fertility", "land", "fertilizer", "timing", "samay"].some((term) => normalized.includes(term))) {
     return { label: /fertilizer|samay|timing/i.test(value) ? "Fertilizer ka samay" : t("nav.soil"), route: "/soilhealth" };
   }

   if (["irrigation", "water", "drip", "moisture", "rainfall", "pani"].some((term) => normalized.includes(term))) {
     return { label: "Irrigation tips", route: "/weather" };
   }

   if (["disease", "blight", "pest", "fungus", "crop disease", "leaf", "bimari", "fasal"].some((term) => normalized.includes(term))) {
     return { label: "Fasal ki bimari", route: "/advisors" };
   }

   if (["advisor", "expert", "consultant", "help"].some((term) => normalized.includes(term))) {
     return { label: t("common.advisors"), route: "/advisors" };
   }

   if (["contact", "support", "call", "reach"].some((term) => normalized.includes(term))) {
     return { label: t("nav.contact"), route: "/contact" };
   }

   if (["about", "about us", "company"].some((term) => normalized.includes(term))) {
     return { label: "About Us", route: "/about-us" };
   }

   if (["login", "sign in", "signup", "register"].some((term) => normalized.includes(term))) {
     return { label: t("profile.login"), route: "/login" };
   }

   return null;
 };

 const faqText: Record<string, string> = {
   [t("nav.community")]: "Community helps you connect with fellow farmers, share experiences, and discover tips, success stories, and local updates.",
   [t("nav.weather")]: "Weather shows live forecast details like rainfall, temperature, and seasonal alerts so you can plan field work and irrigation better.",
   [t("common.mandiBhav")]: "Mandi Bhav gives current crop prices across local mandis so you can compare rates before selling your produce.",
   [t("nav.schemes")]: "Government Schemes lists subsidy and support programs for farmers, including eligibility and application updates.",
   [t("common.advisors")]: "Advisors gives expert guidance on crop planning, pest management, fertilizer use, and seasonal best practices.",
   [t("nav.soil")]: "Soil Health helps track fertility, soil condition, and recommendations for stronger crop performance.",
   [t("nav.contact")]: "Contact helps you reach support for app issues, service help, and agricultural guidance.",
   "About Us": "About Us explains who KisaanSathi is, what it stands for, and how it supports farmers with practical digital tools.",
   [t("profile.login")]: "Login lets you access your account, saved preferences, and personalized farmer services.",
   "Fasal ki bimari": "Agar paudhe mein yellowing, spots, wilt ya powdery fungus dikh raha hai, toh ye crop disease ho sakta hai. Infected leaves ko remove karein, overwatering se bachen, aur advisor se treatment timing confirm karen.",
   "Fertilizer ka samay": "Fertilizer best tab lagta hai jab crop early growth ya flowering stage mein ho. Split dose mein apply karna, soil test ke hisaab se, aur local recommendation follow karna better hota hai taaki wastage na ho.",
   "Irrigation tips": "Irrigation ka timing crop stage, soil moisture aur weather par depend karta hai. Deep watering rakhein, lekin too frequent watering se bachen. Baarish ki condition ko bhi dhyan mein rakhein.",
   "Subsidy ki eligibility": "Subsidy eligibility mein land ownership, crop type, scheme rules aur application status check hota hai. Current eligibility aur required documents ke liye scheme page dekhna smart rahega.",
   "Mandi mein bechne ke tips": "Mandi mein bechna better karna ho toh daily rates check karen, produce ko clean aur graded rakhen, moisture low rakhen, aur best selling window choose karen taaki profit improve ho.",
 };

 const respondWithFaq = (label: string, route: string) => {
   const answer = faqText[label] || "This section helps farmers with practical information and quick access to useful tools.";
   addMessage("bot", answer, [label], [{ label: "Open page", route }]);
 };

 const handleSend = () => {
   if (!input.trim()) return;

   const userMessage = input.trim();
   const match = getQuickAction(userMessage);

   addMessage("user", userMessage);

   if (userMessage.toLowerCase() === "hi" || userMessage.toLowerCase() === "hello" || userMessage.toLowerCase() === "hii") {
     addMessage(
       "bot",
       "Namaste! Main aapko weather, mandi prices, schemes, soil health, fasal ki bimari, fertilizer ka samay, irrigation tips, subsidy ki eligibility, aur mandi mein bechne ke tips mein madad kar sakta hoon.",
       quickActions.map((action) => action.label)
     );
     setInput("");
     return;
   }

   if (match) {
     respondWithFaq(match.label, match.route);
   } else {
     addMessage(
       "bot",
       "Main weather, mandi prices, schemes, soil health, fasal ki bimari, fertilizer ka samay, irrigation tips, subsidy ki eligibility, aur mandi mein bechne ke tips mein madad kar sakta hoon. Neeche se koi quick action try karein.",
       quickActions.map((action) => action.label)
     );
   }

   setInput("");
 };

 const handleQuickLink = (label: string) => {
   const match = quickActions.find((action) => action.label === label);
   if (!match) return;

   addMessage("user", label);
   respondWithFaq(label, match.route);
 };

 const handleCtaClick = (route: string) => {
   navigate(route);
 };

 return (
   <div className="chat-assistant">
     <button className="chat-toggle" onClick={() => setOpen((prev) => !prev)} aria-label="Open chat assistant">
       🌾
     </button>

     {open && (
       <div className="chat-assistant-window">
         <div className="chat-assistant-header">
           <div className="chat-assistant-brand">
             <div className="chat-assistant-icon">🌾</div>
             <div className="chat-assistant-header-text">
               <div className="chat-assistant-header-title">Samadhan</div>
               <div className="chat-assistant-header-subtitle">Aapka agri guide</div>
             </div>
           </div>
         </div>

         <div className="chat-messages">
           {chatLog.map((message) => (
             <div key={message.id} className={`chat-message ${message.sender}`}>
               <div className="chat-message-bubble">{message.text}</div>
               {message.quickActions && (
                 <div className="chat-option-buttons">
                   {message.quickActions.map((page) => (
                     <button key={`${message.id}-${page}`} onClick={() => handleQuickLink(page)}>
                       {page}
                     </button>
                   ))}
                 </div>
               )}
               {message.cta && (
                 <div className="chat-cta-buttons">
                   {message.cta.map((action) => (
                     <button key={`${message.id}-${action.route}`} onClick={() => handleCtaClick(action.route)}>
                       {action.label}
                     </button>
                   ))}
                 </div>
               )}
             </div>
           ))}
           <div ref={messagesEndRef} />
         </div>

         <div className="chat-box">
           <input
             type="text"
             value={input}
             placeholder="Aapka sawal likhein..."
             onChange={(e) => setInput(e.target.value)}
             onKeyDown={(e) => e.key === "Enter" && handleSend()}
           />
           <button type="button" onClick={handleSend} aria-label="Send message">
             <FiArrowRight size={18} />
           </button>
         </div>
       </div>
     )}
   </div>
 );
}