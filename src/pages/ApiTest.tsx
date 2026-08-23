import { useEffect } from "react";
import { KisaanAPI } from "../api/kisanService";

export default function ApiTest() {
  useEffect(() => {
    async function test() {
      const faq = await KisaanAPI.getFAQs();
      const banner = await KisaanAPI.getBanners();
      const feed = await KisaanAPI.getFeeds();

      console.log("FAQ", JSON.stringify(faq, null, 2));
      console.log("Banner", JSON.stringify(banner, null, 2));
      console.log("Feed", JSON.stringify(feed, null, 2));
    }

    test();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>API Test Working</h1>
    </div>
  );
}