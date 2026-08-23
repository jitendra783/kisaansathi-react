import { useEffect, useState } from "react";
import { KisaanAPI } from "../api/kisanService";

interface Crop {
  id: number;
  name: string;
  season: string;
  image?: string;
  description?: string;
}

function CropPage() {
  const [loading, setLoading] = useState(true);
  const [crops, setCrops] = useState<Crop[]>([]);

  useEffect(() => {
    async function load() {
      const res = await KisaanAPI.getCrops();

      if (!res.error) {
        // Adjust this based on your backend response
        const data = (res.data as any)?.data ?? [];
        setCrops(data);
      } else {
        console.error(res.message);
      }

      setLoading(false);
    }

    load();
  }, []);

  if (loading) {
    return <h3>लोड हो रहा है...</h3>;
  }

  return (
    <div className="container">
      <h2>फसलें</h2>

      {crops.length === 0 ? (
        <p>कोई फसल नहीं मिली।</p>
      ) : (
        crops.map((crop) => (
          <div key={crop.id} className="crop-card">
            <h3>{crop.name}</h3>
            <p>{crop.season}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default CropPage;