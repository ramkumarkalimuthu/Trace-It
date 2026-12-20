import { useState } from "react";
import ItemCard from "../components/ItemCard";
import useFetch from "../hooks/useFetch";
import { useReports } from "../context/ReportContext";

function Home() {
  const { data, loading, error } = useFetch(
    "https://dummyjson.com/products?limit=40&select=title,description,category,thumbnail"
  );

  const { reports } = useReports();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [category, setCategory] = useState("All categories");
  const [showResolved, setShowResolved] = useState(false);

  const apiItems = data.map((post) => ({
    id: `api-${post.id}`,
    title: post.title,
    type: post.id % 2 === 0 ? "Lost" : "Found",
    category: post.category || "General",
    location: "Chennai",
    description: post.description,
    image: post.thumbnail,
    date: "20 Dec 2026",
    reportedBy: "Meena L.",
    resolved: false,
    isApiItem: true
  }));

  const allItems = [...reports, ...apiItems];
  const categories = [
    "All categories",
    ...new Set(allItems.map((item) => item.category).filter(Boolean))
  ];

  const filteredItems = allItems.filter((item) => {
    const query = search.toLowerCase();
    const matchesSearch =
      item.title.toLowerCase().includes(query) ||
      item.location.toLowerCase().includes(query) ||
      item.description?.toLowerCase().includes(query);
    const matchesFilter = filter === "All" || item.type === filter;
    const matchesCategory =
      category === "All categories" || item.category === category;
    const matchesResolved = showResolved || !item.resolved;

    return matchesSearch && matchesFilter && matchesCategory && matchesResolved;
  });

  return (
    <main className="discover-container">
      <section className="discover-toolbar" aria-label="Item filters">
        <input
          className="search-input"
          type="text"
          placeholder="Search by name, place or description..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="category-select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>

        <div className="status-tabs" aria-label="Item status">
          {["All", "Lost", "Found"].map((option) => (
            <button
              type="button"
              key={option}
              className={filter === option ? "active" : ""}
              onClick={() => setFilter(option)}
            >
              {option}
            </button>
          ))}
        </div>

        <label className="resolved-toggle">
          <input
            type="checkbox"
            checked={showResolved}
            onChange={(e) => setShowResolved(e.target.checked)}
          />
          <span>Show resolved</span>
        </label>
      </section>

      {loading && <p>Loading items...</p>}
      {error && <p>{error}</p>}

      {!loading && (
        <p className="results-count">{filteredItems.length} items found</p>
      )}

      <div className="items-grid">
        {filteredItems.map((item) => (
          <ItemCard key={item.id} item={item} />
        ))}
      </div>

      {!loading && filteredItems.length === 0 && (
        <p>No items found.</p>
      )}
    </main>
  );
}

export default Home;