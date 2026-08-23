import "./SearchBar.css";
import { FiSearch } from "react-icons/fi";
import { FaLocationCrosshairs, FaRotate } from "react-icons/fa6";

interface Props {
  search: string;
  setSearch: (value: string) => void;
  onCurrentLocation: () => void;
  onRefresh: () => void;
}

export default function SearchBar({
  search,
  setSearch,
  onCurrentLocation,
  onRefresh,
}: Props) {
  return (
    <section className="weather-search">

      <div className="search-box">

        <FiSearch className="search-icon" />

        <input
          type="text"
          placeholder="Search city, district or village..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      <button
        className="location-btn"
        onClick={onCurrentLocation}
      >
        <FaLocationCrosshairs />
        My Location
      </button>

      <button
        className="refresh-btn"
        onClick={onRefresh}
      >
        <FaRotate />
      </button>

    </section>
  );
}