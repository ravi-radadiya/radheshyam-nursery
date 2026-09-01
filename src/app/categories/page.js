"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import styles from "./page.module.css";
import PlantCard from "@/components/PlantCard";
import plantsData from "@/data/plants.json";

function CategoriesContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Get active filter from URL search params (e.g. ?filter=indoor)
  const activeFilter = searchParams.get("filter") || "all";
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredPlants, setFilteredPlants] = useState(plantsData);

  const filters = [
    { name: "All Plants", slug: "all" },
    { name: "Indoor Air Purifiers", slug: "indoor" },
    { name: "Outdoor Blooms", slug: "outdoor" },
    { name: "Earthy Succulents", slug: "succulents" },
    { name: "Rare Collector", slug: "rare" },
  ];

  // Sync state with url and search term
  useEffect(() => {
    let result = plantsData;

    // Apply category filter
    if (activeFilter !== "all") {
      result = result.filter((plant) => plant.category === activeFilter);
    }

    // Apply text search filter
    if (searchTerm.trim() !== "") {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        (plant) =>
          plant.name.toLowerCase().includes(term) ||
          plant.scientificName.toLowerCase().includes(term) ||
          plant.description.toLowerCase().includes(term)
      );
    }

    setFilteredPlants(result);
  }, [activeFilter, searchTerm]);

  const handleFilterChange = (slug) => {
    // Set query parameter in URL
    if (slug === "all") {
      router.push("/categories");
    } else {
      router.push(`/categories?filter=${slug}`);
    }
  };

  return (
    <>
      {/* Page Header */}
      <section className={styles.header}>
        <div className="container">
          <h1 className={styles.title}>Our Plant Catalog</h1>
          <p className={styles.subtitle}>
            Filter through our high-quality organic plant species to find the perfect addition to your home or landscape project.
          </p>
        </div>
      </section>

      {/* Search & Filter Controls */}
      <section className={styles.searchFilterSection}>
        <div className="container">
          <div className={styles.controlsWrapper}>
            {/* Search Input */}
            <div className={styles.searchBox}>
              <span className={styles.searchIcon}>🔍</span>
              <input
                type="text"
                placeholder="Search plants by name or species..."
                className={styles.searchInput}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Filter Tabs */}
            <div className={styles.filterTabs}>
              {filters.map((filter) => (
                <button
                  key={filter.slug}
                  className={`${styles.tabBtn} ${
                    activeFilter === filter.slug ? styles.activeTabBtn : ""
                  }`}
                  onClick={() => handleFilterChange(filter.slug)}
                >
                  {filter.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Plant Grid */}
      <section className={styles.gridSection}>
        <div className="container">
          {filteredPlants.length > 0 ? (
            <div className={styles.plantsGrid}>
              {filteredPlants.map((plant) => (
                <PlantCard key={plant.slug} plant={plant} />
              ))}
            </div>
          ) : (
            <div className={styles.noResults}>
              <span className={styles.noResultsIcon}>🌵</span>
              <h3 className={styles.noResultsText}>No plants found matching your search.</h3>
              <button
                className={styles.resetBtn}
                onClick={() => {
                  setSearchTerm("");
                  handleFilterChange("all");
                }}
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default function Categories() {
  return (
    <Suspense fallback={<div style={{ textAlign: "center", padding: "100px", fontSize: "1.2rem", color: "var(--primary)" }}>Loading Catalog...</div>}>
      <CategoriesContent />
    </Suspense>
  );
}
