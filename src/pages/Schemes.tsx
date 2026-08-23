import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiFilter } from "react-icons/fi";

import "./Scheme.css";
import FilterDrawer from "../components/FilterDrawer";
import { getSchemes } from "../services/schemeService";
import { useLanguage } from "../context/LanguageContext";

interface Scheme {
  id: number;
  name: string;
  description: string;
  category: string;
  state: string;
  eligibility: string;
  benefits: string;
  official_url: string;
  application_mode: string;
  status: string;
}

interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export default function Schemes() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const [schemes, setSchemes] = useState<Scheme[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  const [showFilters, setShowFilters] = useState(false);

  const [selectedState, setSelectedState] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedMode, setSelectedMode] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");

  const [sortBy, setSortBy] = useState("name");

  const [pagination, setPagination] = useState<Pagination>({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 1,
  });

  useEffect(() => {
    loadSchemes();
  }, [page]);

  const loadSchemes = async () => {
    try {
      setLoading(true);

      const response = await getSchemes(page, 10);

      if (response.error) {
        setError(response.message || "Failed to load schemes");
        return;
      }

      setSchemes(response.data?.schemes ?? []);

      setPagination(
        response.data?.pagination ?? {
          page: 1,
          limit: 10,
          total: 0,
          totalPages: 1,
        }
      );
    } catch (err) {
      console.error(err);
      setError("Failed to load schemes.");
    } finally {
      setLoading(false);
    }
  };

  const states = useMemo(
    () => [...new Set(schemes.map((s) => s.state))].sort(),
    [schemes]
  );

  const categories = useMemo(
    () => [...new Set(schemes.map((s) => s.category))].sort(),
    [schemes]
  );

  const modes = useMemo(
    () => [...new Set(schemes.map((s) => s.application_mode))].sort(),
    [schemes]
  );

  const filteredSchemes = useMemo(() => {
    let data = [...schemes];

    if (search.trim()) {
      const keyword = search.toLowerCase();

      data = data.filter(
        (scheme) =>
          scheme.name.toLowerCase().includes(keyword) ||
          scheme.description.toLowerCase().includes(keyword)
      );
    }

    if (selectedState) {
      data = data.filter((s) => s.state === selectedState);
    }

    if (selectedCategory) {
      data = data.filter((s) => s.category === selectedCategory);
    }

    if (selectedMode) {
      data = data.filter((s) => s.application_mode === selectedMode);
    }

    if (selectedStatus) {
      data = data.filter((s) => s.status === selectedStatus);
    }

    data.sort((a, b) => {
      switch (sortBy) {
        case "state":
          return a.state.localeCompare(b.state);

        case "category":
          return a.category.localeCompare(b.category);

        case "status":
          return a.status.localeCompare(b.status);

        default:
          return a.name.localeCompare(b.name);
      }
    });

    return data;
  }, [
    schemes,
    search,
    selectedState,
    selectedCategory,
    selectedMode,
    selectedStatus,
    sortBy,
  ]);

  if (loading) {
    return (
      <div className="schemes-container">
        <h2>{t("schemes.loading")}</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="schemes-container">
        <h2>{error}</h2>
      </div>
    );
  }

  return (
    <>
      <div className="schemes-container">
 
        <h1>📜 {t("schemes.title")}</h1>
 
        <div className="scheme-toolbar">
 
          <input
            type="text"
            placeholder={`🔍 ${t("schemes.searchPlaceholder")}`}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="toolbar-actions">

            <button
              className="filter-btn"
              onClick={() => setShowFilters(true)}
            >
              <FiFilter />
              {t("schemes.filters")}
            </button>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="name">{t("schemes.sortName")}</option>
              <option value="state">{t("schemes.sortState")}</option>
              <option value="category">{t("schemes.sortCategory")}</option>
              <option value="status">{t("schemes.sortStatus")}</option>
            </select>

          </div>

        </div>

        <p>
          {t("schemes.showing")} <strong>{filteredSchemes.length}</strong> {t("schemes.of")} {" "}
          <strong>{pagination.total}</strong> {t("schemes.schemes")}
        </p>

        <div className="scheme-grid">
          {filteredSchemes.length === 0 ? (
            <p>No schemes found.</p>
          ) : (
            filteredSchemes.map((scheme) => (
              <div
                key={scheme.id}
                className="scheme-card"
              >
                <h3>{scheme.name}</h3>

                <p>
                  {scheme.description.length > 180
                    ? scheme.description.substring(0, 180) + "..."
                    : scheme.description}
                </p>

                <div className="scheme-meta">
                  <span>{scheme.category}</span>
                  <span>{scheme.state}</span>
                  <span>{scheme.application_mode}</span>

                  <span
                    className={
                      scheme.status === "ACTIVE"
                        ? "status-active"
                        : "status-inactive"
                    }
                  >
                    {scheme.status}
                  </span>
                </div>

                <button
                  onClick={() =>
                    navigate(`/schemes/${scheme.id}`)
                  }
                >
                  Read More →
                </button>
              </div>
            ))
          )}
        </div>

        <div className="pagination">

          <button
            disabled={pagination.page === 1}
            onClick={() => setPage((p) => p - 1)}
          >
            Previous
          </button>

          <span>
            Page {pagination.page} of {pagination.totalPages}
          </span>

          <button
            disabled={pagination.page === pagination.totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            Next
          </button>

        </div>
      </div>

      <FilterDrawer
        open={showFilters}
        onClose={() => setShowFilters(false)}

        states={states}
        categories={categories}
        modes={modes}

        selectedState={selectedState}
        setSelectedState={setSelectedState}

        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}

        selectedMode={selectedMode}
        setSelectedMode={setSelectedMode}

        selectedStatus={selectedStatus}
        setSelectedStatus={setSelectedStatus}

        onClear={() => {
          setSelectedState("");
          setSelectedCategory("");
          setSelectedMode("");
          setSelectedStatus("");
        }}
      />
    </>
  );
}