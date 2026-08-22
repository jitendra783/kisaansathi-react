import { useMemo, useRef, useState } from "react";
import "./mandi.css";

interface Mandi {
  name: string;
  state: string;
}

interface Crop {
  name: string;
  category: string;
}

interface MandiPrice {
  crop: string;
  price: number;
  unit: string;
}

interface CropPrice {
  mandi: string;
  price: number;
  unit: string;
}

const mandis: Mandi[] = [
  { name: "Delhi", state: "Delhi" },
  { name: "Mumbai", state: "Maharashtra" },
  { name: "Jaipur", state: "Rajasthan" },
  { name: "Lucknow", state: "Uttar Pradesh" },
  { name: "Indore", state: "Madhya Pradesh" },
  { name: "Nagpur", state: "Maharashtra" },
  { name: "Ahmedabad", state: "Gujarat" },
  { name: "Hyderabad", state: "Telangana" },
];

const crops: Crop[] = [
  { name: "Wheat", category: "Cereals" },
  { name: "Rice", category: "Cereals" },
  { name: "Maize", category: "Cereals" },
  { name: "Soybean", category: "Oil Seeds" },
  { name: "Cotton", category: "Cash Crops" },
  { name: "Sugarcane", category: "Cash Crops" },
];

const mandiPrices: Record<string, MandiPrice[]> = {
  Delhi: [
    { crop: "Wheat", price: 2100, unit: "₹/quintal" },
    { crop: "Rice", price: 2200, unit: "₹/quintal" },
    { crop: "Sugarcane", price: 2800, unit: "₹/ton" },
  ],

  Mumbai: [
    { crop: "Cotton", price: 3500, unit: "₹/quintal" },
    { crop: "Maize", price: 1950, unit: "₹/quintal" },
  ],

  Jaipur: [
    { crop: "Wheat", price: 2050, unit: "₹/quintal" },
    { crop: "Soybean", price: 2800, unit: "₹/quintal" },
  ],

  Lucknow: [
    { crop: "Rice", price: 2150, unit: "₹/quintal" },
    { crop: "Sugarcane", price: 2750, unit: "₹/ton" },
  ],

  Indore: [
    { crop: "Soybean", price: 2900, unit: "₹/quintal" },
    { crop: "Cotton", price: 3600, unit: "₹/quintal" },
  ],

  Nagpur: [
    { crop: "Maize", price: 2000, unit: "₹/quintal" },
    { crop: "Wheat", price: 2080, unit: "₹/quintal" },
  ],

  Ahmedabad: [
    { crop: "Cotton", price: 3400, unit: "₹/quintal" },
    { crop: "Sugarcane", price: 2700, unit: "₹/ton" },
  ],

  Hyderabad: [
    { crop: "Rice", price: 2250, unit: "₹/quintal" },
    { crop: "Soybean", price: 2850, unit: "₹/quintal" },
  ],
};

const cropPrices: Record<string, CropPrice[]> = {};

Object.entries(mandiPrices).forEach(([mandi, prices]) => {
  prices.forEach((item) => {
    if (!cropPrices[item.crop]) {
      cropPrices[item.crop] = [];
    }

    cropPrices[item.crop].push({
      mandi,
      price: item.price,
      unit: item.unit,
    });
  });
});

export default function Mandi() {
  const [view, setView] = useState<"mandi" | "crop">("mandi");

  const [selected, setSelected] = useState("");

  const [search, setSearch] = useState("");

  const [selectedState, setSelectedState] = useState("");

  const [selectedCategory, setSelectedCategory] = useState("");

  const sectionRef = useRef<HTMLDivElement>(null);

  const scrollToSection = () => {
    if (!sectionRef.current) return;

    const navbar =
      document.querySelector(".navbar") as HTMLElement | null;

    const navbarHeight = navbar?.offsetHeight ?? 80;

    const top =
      sectionRef.current.getBoundingClientRect().top +
      window.scrollY -
      navbarHeight -
      10;

    window.scrollTo({
      top,
      behavior: "smooth",
    });
  };

  const states = useMemo(
    () => [...new Set(mandis.map((m) => m.state))].sort(),
    []
  );

  const categories = useMemo(
    () => [...new Set(crops.map((c) => c.category))].sort(),
    []
  );

  const filteredList = useMemo(() => {
    if (view === "mandi") {
      return mandis.filter((m) => {
        const searchMatch = m.name
          .toLowerCase()
          .includes(search.toLowerCase());

        const stateMatch =
          !selectedState || m.state === selectedState;

        return searchMatch && stateMatch;
      });
    }

    return crops.filter((c) => {
      const searchMatch = c.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const categoryMatch =
        !selectedCategory ||
        c.category === selectedCategory;

      return searchMatch && categoryMatch;
    });
  }, [
    view,
    search,
    selectedState,
    selectedCategory,
  ]);

  const handleViewChange = (
    value: "mandi" | "crop"
  ) => {
    setView(value);

    setSelected("");

    setSearch("");

    setSelectedState("");

    setSelectedCategory("");

    setTimeout(scrollToSection, 100);
  };
  return (
    <div className="mandi-container">

      <h1>🌾 Mandi Bhav</h1>

      <div className="mandi-intro">
        <p style={{ fontWeight: 700, fontSize: "18px" }}>
          जाने क्या है आज के मण्डी भाव
        </p>

        <p>
          आज के मंडी भाव जानने के लिए नीचे अलग-अलग शहरों की मंडियों तथा
          फसलों की जानकारी उपलब्ध है।
        </p>

        <p>
          Compare mandi prices across India and quickly find the best prices
          for your crops.
        </p>
      </div>

      <div ref={sectionRef} className="mandi-dashboard">

        <div className="dashboard-header">

         <div className="filter-row">

  <input
    type="text"
    placeholder={
      view === "mandi"
        ? "🔍 Search Mandi..."
        : "🔍 Search Crop..."
    }
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />

  <select
    value={view}
    onChange={(e) =>
      handleViewChange(e.target.value as "mandi" | "crop")
    }
  >
    <option value="mandi">🏪 Mandi Wise</option>
    <option value="crop">🌾 Crop Wise</option>
  </select>

  {view === "mandi" ? (
    <select
      value={selectedState}
      onChange={(e) => setSelectedState(e.target.value)}
    >
      <option value="">All States</option>

      {states.map((state) => (
        <option key={state}>{state}</option>
      ))}
    </select>
  ) : (
    <select
      value={selectedCategory}
      onChange={(e) => setSelectedCategory(e.target.value)}
    >
      <option value="">All Categories</option>

      {categories.map((category) => (
        <option key={category}>{category}</option>
      ))}
    </select>
  )}

  <select>
    <option>Name A-Z</option>
    <option>Name Z-A</option>
  </select>

</div>

        </div>


        <div className="dashboard-body">

          <div className="left-panel">

            {filteredList.length === 0 ? (
              <div className="empty-state">
                No results found
              </div>
            ) : (
              filteredList.map((item) => (
                <div
                  key={item.name}
                  className={`list-card ${selected === item.name
                    ? "selected"
                    : ""
                    }`}
                  onClick={() => {
                    setSelected(item.name);

                    setTimeout(scrollToSection, 100);
                  }}
                >
                  <h4>{item.name}</h4>

                  <small>
                    {view === "mandi"
                      ? (item as Mandi).state
                      : (item as Crop).category}
                  </small>
                </div>
              ))
            )}

          </div>

          <div className="right-panel">

            {!selected && (
              <div className="placeholder">

                <h2>
                  Select a{" "}
                  {view === "mandi"
                    ? "Mandi"
                    : "Crop"}
                </h2>

                <p>
                  Details and latest prices will appear
                  here.
                </p>

              </div>
            )}

            {selected && (

              <>

                <div className="details-header">

                  <h2>

                    {view === "mandi"
                      ? `${selected} Mandi`
                      : `${selected} Crop`}

                  </h2>

                </div>

                <table className="price-table">

                  <thead>

                    <tr>

                      <th>
                        {view === "mandi"
                          ? "Crop"
                          : "Mandi"}
                      </th>

                      <th>Price</th>

                    </tr>

                  </thead>

                  <tbody>

                    {view === "mandi"
                      ? mandiPrices[selected]?.map(
                        (item) => (
                          <tr key={item.crop}>
                            <td>{item.crop}</td>

                            <td>
                              {item.price} {item.unit}
                            </td>
                          </tr>
                        )
                      )
                      : cropPrices[selected]?.map(
                        (item) => (
                          <tr key={item.mandi}>
                            <td>{item.mandi}</td>

                            <td>
                              {item.price} {item.unit}
                            </td>
                          </tr>
                        )
                      )}

                  </tbody>

                </table>

              </>

            )}

          </div>

        </div>

      </div>

    </div>
  )
};