import { useEffect, useMemo, useRef, useState } from "react";
import useDebounce from "../hooks/useDebounce";
import "./mandi.css";
import { useLanguage } from "../context/LanguageContext";
import { getMandiPrices } from "../services/mandiService";
import { API_BASE_URL } from "../Config";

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
  unit?: string;
  // Normalized optional fields from backend
  min?: number;
  modal?: number;
  max?: number;
  arrivalDate?: string;
  date?: string;
}

interface CropPrice {
  mandi: string;
  price: number;
  unit?: string;
  // Normalized optional fields from backend
  min?: number;
  modal?: number;
  max?: number;
  arrivalDate?: string;
  date?: string;
}

const fallbackMandis: Mandi[] = [
  { name: "Delhi", state: "Delhi" },
  { name: "Mumbai", state: "Maharashtra" },
  { name: "Jaipur", state: "Rajasthan" },
  { name: "Lucknow", state: "Uttar Pradesh" },
  { name: "Indore", state: "Madhya Pradesh" },
  { name: "Nagpur", state: "Maharashtra" },
  { name: "Ahmedabad", state: "Gujarat" },
  { name: "Hyderabad", state: "Telangana" },
];

const fallbackCrops: Crop[] = [
  { name: "Wheat", category: "Cereals" },
  { name: "Rice", category: "Cereals" },
  { name: "Maize", category: "Cereals" },
  { name: "Soybean", category: "Oil Seeds" },
  { name: "Cotton", category: "Cash Crops" },
  { name: "Sugarcane", category: "Cash Crops" },
];

const fallbackMandiPrices: Record<string, MandiPrice[]> = {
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

const fallbackCropPrices: Record<string, CropPrice[]> = {};
Object.entries(fallbackMandiPrices).forEach(([mandi, prices]) => {
  prices.forEach((item) => {
    if (!fallbackCropPrices[item.crop]) {
      fallbackCropPrices[item.crop] = [];
    }

    fallbackCropPrices[item.crop].push({
      mandi,
      price: item.price,
      unit: item.unit,
    });
  });
});

const normalizeMandiResponse = (response: any) => {
  const fallback = {
    mandis: fallbackMandis,
    crops: fallbackCrops,
    mandiPrices: fallbackMandiPrices,
    cropPrices: fallbackCropPrices,
  };

  const rawData = Array.isArray(response)
    ? response
    : Array.isArray(response?.data)
      ? response.data
      : Array.isArray(response?.items)
        ? response.items
        : Array.isArray(response?.prices)
          ? response.prices
          : Array.isArray(response?.results)
            ? response.results
            : [];

  if (!rawData.length) return fallback;

  const mandisMap = new Map<string, Mandi>();
  const cropsMap = new Map<string, Crop>();
  const mandiPricesMap: Record<string, MandiPrice[]> = {};
  const cropPricesMap: Record<string, CropPrice[]> = {};

  const toText = (value: unknown) =>
    typeof value === "string" ? value.trim() : "";

  const toNumber = (value: unknown) => {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : 0;
  };

  rawData.forEach((item: any) => {
    const mandiName =
      toText(item.mandi) ||
      toText(item.market) ||
      toText(item.name) ||
      toText(item.mandiName) ||
      toText(item.marketName) ||
      toText(item.district) ||
      "Unknown Mandi";

    const stateName =
      toText(item.state) ||
      toText(item.stateName) ||
      toText(item.location) ||
      toText(item.marketState) ||
      toText(item.region) ||
      "India";

    const cropName =
      toText(item.crop) ||
      toText(item.cropName) ||
      toText(item.commodity) ||
      toText(item.productName) ||
      "Unknown Crop";

    const category =
      toText(item.category) ||
      toText(item.cropCategory) ||
      toText(item.type) ||
      "General";

    const unit =
      toText(item.unit) ||
      toText(item.priceUnit) ||
      "₹/quintal";

    const price = toNumber(
      item.modal_price ??
      item.price ??
      item.currentPrice ??
      item.marketPrice ??
      item.rate ??
      item.pricePerQuintal ??
      item.min_price
    );

    if (!mandisMap.has(mandiName)) {
      mandisMap.set(mandiName, { name: mandiName, state: stateName });
    }

    if (!cropsMap.has(cropName)) {
      cropsMap.set(cropName, { name: cropName, category });
    }

    if (!mandiPricesMap[mandiName]) {
      mandiPricesMap[mandiName] = [];
    }

    const existingMandiCrop = mandiPricesMap[mandiName].find(
      (entry) => entry.crop === cropName
    );

    // also pick up min/modal/max and arrival date if backend provides them
    const minVal = toNumber(
      item.min_price ?? item.MinPrice ?? item.minPrice ?? item.min
    );

    const modalVal = toNumber(
      item.modal_price ?? item.ModalPrice ?? item.modalPrice ?? item.modal ?? item.price
    );

    const maxVal = toNumber(
      item.max_price ?? item.MaxPrice ?? item.maxPrice ?? item.max
    );

    const arrivalDate =
      toText(item.arrival_date ?? item.ArrivalDate ?? item.arrivalDate ?? item.date ?? item.price_date);

    if (!existingMandiCrop) {
      mandiPricesMap[mandiName].push({
        crop: cropName,
        price,
        unit,
        min: minVal || undefined,
        modal: modalVal || undefined,
        max: maxVal || undefined,
        arrivalDate: arrivalDate || undefined,
        date: arrivalDate || undefined,
      });
    }

    if (!cropPricesMap[cropName]) {
      cropPricesMap[cropName] = [];
    }

    const existingCropMandi = cropPricesMap[cropName].find(
      (entry) => entry.mandi === mandiName
    );

    if (!existingCropMandi) {
      cropPricesMap[cropName].push({
        mandi: mandiName,
        price,
        unit,
        min: minVal || undefined,
        modal: modalVal || undefined,
        max: maxVal || undefined,
        arrivalDate: arrivalDate || undefined,
        date: arrivalDate || undefined,
      });
    }
  });

  if (!mandisMap.size) return fallback;

  return {
    mandis: Array.from(mandisMap.values()),
    crops: Array.from(cropsMap.values()),
    mandiPrices: mandiPricesMap,
    cropPrices: cropPricesMap,
  };
};

export default function Mandi() {
  const { t } = useLanguage();
  const [view, setView] = useState<"mandi" | "crop">("mandi");
  const [selected, setSelected] = useState("");
  const [search, setSearch] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [backendData, setBackendData] = useState(() => normalizeMandiResponse(null));
  const [rawApiData, setRawApiData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const sectionRef = useRef<HTMLDivElement>(null);

  // debounced search using hook
  const debouncedSearch = useDebounce(search, 300);

  useEffect(() => {
    let ignore = false;

    const loadPrices = async (queryParams?: { search?: string; state?: string; sort?: string; view?: string }) => {
      try {
        setIsLoading(true);
        const response = await getMandiPrices(queryParams);

        if (ignore) return;

        const apiUrl = `${API_BASE_URL}/v1/mandi/prices` + (queryParams ? `?${new URLSearchParams(queryParams as any).toString()}` : '');
        if (!response.error && response.data) {
          // store raw response and normalized data
          setRawApiData({ url: apiUrl, status: response.status, ok: true, body: response.data });
          setBackendData(normalizeMandiResponse(response.data));
        } else {
          // capture whatever body or error message exists to help debug
          setRawApiData({ url: apiUrl, status: response.status ?? 0, ok: false, body: response.data ?? response });
          setBackendData(normalizeMandiResponse(null));
        }
      } catch {
        if (!ignore) {
          setRawApiData(null);
          setBackendData(normalizeMandiResponse(null));
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    };

    // kick off initial load without filters
    loadPrices();

    return () => {
      ignore = true;
    };
  }, []);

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
    () => [...new Set(backendData.mandis.map((m) => m.state))].sort(),
    [backendData.mandis]
  );
 
  const categories = useMemo(
    () => [...new Set(backendData.crops.map((c) => c.category))].sort(),
    [backendData.crops]
  );

  // counts for chips
  const stateCounts = useMemo(() => {
    const map: Record<string, number> = {};
    backendData.mandis.forEach((m) => {
      const key = m.state || 'Unknown';
      map[key] = (map[key] || 0) + 1;
    });
    return map;
  }, [backendData.mandis]);

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = {};
    backendData.crops.forEach((c) => {
      const key = c.category || 'General';
      map[key] = (map[key] || 0) + 1;
    });
    return map;
  }, [backendData.crops]);

  // use debounced search for better UX
  const filteredList = useMemo(() => {
    if (view === "mandi") {
      const list = backendData.mandis.filter((m) => {
        const searchMatch = m.name
          .toLowerCase()
          .includes(debouncedSearch.toLowerCase());

        const stateMatch =
          !selectedState || m.state === selectedState;

        return searchMatch && stateMatch;
      });

      if (sortBy === 'name') return list.sort((a,b) => a.name.localeCompare(b.name));
      return list;
    }

    const crops = backendData.crops.filter((c) => {
      const searchMatch = c.name
        .toLowerCase()
        .includes(debouncedSearch.toLowerCase());

      const categoryMatch =
        !selectedCategory ||
        c.category === selectedCategory;

      return searchMatch && categoryMatch;
    });

    if (sortBy === 'name') return crops.sort((a,b) => a.name.localeCompare(b.name));
    return crops;
  }, [
    view,
    search,
    selectedState,
    selectedCategory,
    backendData,
    sortBy,
  ]);

  // Format price for display: show '-' when value is null/undefined/0 or non-finite
  const formatPriceDisplay = (val?: number, unit?: string) => {
    if (val == null || !Number.isFinite(val) || val === 0) return '-';
    return `${val} ${unit ?? ''}`.trim();
  };

  // items for currently selected mandi/crop
  const selectedItems = useMemo(() => {
    if (!selected) return [];
    return view === 'mandi'
      ? backendData.mandiPrices[selected] || []
      : backendData.cropPrices[selected] || [];
  }, [view, selected, backendData]);

  // aggregate summary values for summary row
  const summary = useMemo(() => {
    if (!selectedItems || !selectedItems.length) return null;
    // prefer modal if available
    const modalItem = selectedItems.find((it) => it.modal && Number.isFinite(it.modal) && it.modal !== 0);
    const modal = modalItem ? modalItem.modal : (selectedItems[0].price ?? null);
    const min = selectedItems.reduce((acc, it) => {
      const v = it.min ?? it.price ?? 0; return acc == null ? v : Math.min(acc, v);
    }, null as number | null);
    const max = selectedItems.reduce((acc, it) => {
      const v = it.max ?? it.price ?? 0; return acc == null ? v : Math.max(acc, v);
    }, null as number | null);
    // latest arrival date
    const date = selectedItems.map(it => it.arrivalDate ?? it.date ?? '').filter(Boolean).sort().slice(-1)[0] ?? '';
    return { modal, min, max, date };
  }, [selectedItems]);

  // Parse raw API response into a short human-friendly message for debug
  const parseApiDebugMessage = (raw: any): string | null => {
    if (!raw) return null;
    const status = raw.status ?? 0;
    const ok = raw.ok ?? false;
    const body = raw.body;
    const url = raw.url ?? '';

    if (!ok) {
      if (status === 0) return `Network error/CORS — could not reach ${url}`;
      if (status === 401) return 'Unauthorized (401) — please login.';
      if (status === 403) return 'Forbidden (403) — access denied.';
      if (status === 404) return `Endpoint not found (404): ${url}`;
      if (status >= 500) return `Server error (${status}) — check backend logs.`;

      const msg = body?.Message || body?.message || body?.error || body?.detail || (typeof body === 'string' ? body : null);
      if (msg) {
        const lc = String(msg).toLowerCase();
        if (lc.includes('relation') || lc.includes('sql') || lc.includes('syntax') || lc.includes('panic') || lc.includes('error')) {
          return `Backend error: ${msg}`;
        }
        return String(msg);
      }

      return `Request failed with status ${status}`;
    }

    // ok === true
    if (Array.isArray(body) && body.length === 0) return 'No data returned (empty array).';
    if (body == null) return 'No data returned from API.';
    if (body.data && Array.isArray(body.data) && body.data.length === 0) return 'No data returned (data array empty).';

    return null;
  };

  const apiDebugMessage = useMemo(() => parseApiDebugMessage(rawApiData), [rawApiData]);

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

      <h1>🌾 {t("mandi.title")}</h1>

      <div className="mandi-intro">
        <p style={{ fontWeight: 700, fontSize: "18px" }}>
          {t("mandi.introTag")}
        </p>

        <p>
          {t("mandi.introDetail1")}
        </p>

        <p>
          {t("mandi.introDetail2")}
        </p>
      </div>

      <div ref={sectionRef} className="mandi-dashboard">

        {isLoading && (
         <div className="mandi-loading">
           Loading latest mandi prices from backend...
         </div>
        )}

        {/* Top summary */}
        <div className="summary-row">
          {selected ? (
            <div className="summary-inner">
              <div className="summary-left">
                <h3>{view === 'mandi' ? `${selected} Mandi` : `${selected} Crop`}</h3>
                <div className="summary-meta">
                  <span>Items: {selectedItems.length}</span>
                  <span>• State/Country: { (backendData.mandis.find(m=>m.name===selected)?.state) ?? '-' }</span>
                </div>
              </div>

              <div className="summary-right">
                <div className="modal-badge">
                  <div className="modal-label">Modal</div>
                  <div className="modal-value">{summary ? formatPriceDisplay(summary.modal ?? undefined, selectedItems[0]?.unit) : '-'}</div>
                </div>

                <div className="minmax">
                  <div>Min: <strong>{summary ? formatPriceDisplay(summary.min ?? undefined, selectedItems[0]?.unit) : '-'}</strong></div>
                  <div>Max: <strong>{summary ? formatPriceDisplay(summary.max ?? undefined, selectedItems[0]?.unit) : '-'}</strong></div>
                  <div>Date: <strong>{summary?.date ?? '-'}</strong></div>
                </div>
              </div>
            </div>
          ) : null }
        </div>

        <div className="dashboard-header">

         <div className="filter-row sticky">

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

  <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
    <option value="name">Name A-Z</option>
    <option value="name_desc">Name Z-A</option>
  </select>

  <button className="reset-btn" onClick={() => { setSearch(''); setSelectedState(''); setSelectedCategory(''); setSortBy('name'); setSelected(''); }} title="Reset filters">Reset</button>
 
</div>
 
        </div>

        {/* Active filter chips */}
        <div className="filter-chips">
          {search && (
            <div className="chip">
              Search: "{search}"
              <button className="chip-close" onClick={() => setSearch('')}>×</button>
            </div>
          )}

          {selectedState && (
            <div className="chip">
              State: {selectedState}
              <button className="chip-close" onClick={() => setSelectedState('')}>×</button>
            </div>
          )}

          {selectedCategory && (
            <div className="chip">
              Category: {selectedCategory}
              <button className="chip-close" onClick={() => setSelectedCategory('')}>×</button>
            </div>
          )}

          {sortBy && sortBy !== 'name' && (
            <div className="chip">
              Sort: {sortBy === 'name_desc' ? 'Name Z-A' : sortBy}
              <button className="chip-close" onClick={() => setSortBy('name')}>×</button>
            </div>
          )}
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

                {apiDebugMessage && (
                  <div className="api-error">
                    <strong>API Issue:</strong> {apiDebugMessage}
                  </div>
                )}

                <table className="price-table">

                  <thead>

                    <tr>

                      <th>
                        {view === "mandi"
                          ? "Crop"
                          : "Mandi"}
                      </th>

                      <th>Min</th>
                      <th>Modal</th>
                      <th>Max</th>
                      <th>Date</th>

                    </tr>

                  </thead>

                  <tbody>

                    {view === "mandi"
                      ? (backendData.mandiPrices[selected] || []).map(
                        (item) => (
                          <tr key={`${selected}-${item.crop}`}>
                            <td>{item.crop}</td>

                            <td>{formatPriceDisplay(item.min ?? item.price, item.unit)}</td>
                            <td className={item.modal != null && Number.isFinite(item.modal) && item.modal !== 0 ? 'modal-highlight' : undefined}>{formatPriceDisplay(item.modal ?? item.price, item.unit)}</td>
                            <td>{formatPriceDisplay(item.max ?? item.price, item.unit)}</td>
                            <td>{item.arrivalDate ?? item.date ?? '-'}</td>
                          </tr>
                        )
                      )
                      : (backendData.cropPrices[selected] || []).map(
                        (item) => (
                          <tr key={`${selected}-${item.mandi}`}>
                            <td>{item.mandi}</td>

                            <td>{formatPriceDisplay(item.min ?? item.price, item.unit)}</td>
                            <td className={item.modal != null && Number.isFinite(item.modal) && item.modal !== 0 ? 'modal-highlight' : undefined}>{formatPriceDisplay(item.modal ?? item.price, item.unit)}</td>
                            <td>{formatPriceDisplay(item.max ?? item.price, item.unit)}</td>
                            <td>{item.arrivalDate ?? item.date ?? '-'}</td>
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