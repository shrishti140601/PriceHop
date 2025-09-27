import Head from "next/head";
import { useState } from "react";
import styles from "@/styles/Home.module.css";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedPlatforms, setSelectedPlatforms] = useState({
    amazon: true,
    flipkart: true,
    myntra: false,
    // snapdeal: false,
  });

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setIsLoading(true);
    // Simulate API call - replace with actual scraping logic
    setTimeout(() => {
      const mockResults = [
        {
          id: 1,
          platform: "Amazon",
          title: `${searchQuery} - Premium Quality`,
          price: "₹2,999",
          originalPrice: "₹3,999",
          rating: 4.5,
          reviews: 1250,
          image: "/placeholder-product.jpg",
          url: "#",
        },
        {
          id: 2,
          platform: "Flipkart",
          title: `${searchQuery} - Best Seller`,
          price: "₹2,799",
          originalPrice: "₹3,799",
          rating: 4.3,
          reviews: 890,
          image: "/placeholder-product.jpg",
          url: "#",
        },
      ];
      setSearchResults(mockResults);
      setIsLoading(false);
    }, 2000);
  };

  const togglePlatform = (platform) => {
    setSelectedPlatforms((prev) => ({
      ...prev,
      [platform]: !prev[platform],
    }));
  };

  return (
    <>
      <Head>
        <title>ScrapDash - Product Price Comparison</title>
        <meta
          name="description"
          content="Compare prices across multiple e-commerce platforms"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>PriceHop</h1>
          {/* <p className={styles.subtitle}>Compare prices across multiple platforms</p> */}
        </header>

        <main className={styles.main}>
          {/* Search Section */}
          <section className={styles.searchSection}>
            <form onSubmit={handleSearch} className={styles.searchForm}>
              <div className={styles.searchInputGroup}>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for products..."
                  className={styles.searchInput}
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  className={styles.searchButton}
                  disabled={isLoading || !searchQuery.trim()}
                >
                  {isLoading ? "Searching..." : "Search"}
                </button>
              </div>
            </form>

            {/* Platform Selection */}
            <div className={styles.platformSelector}>
              <h3>Select Platforms:</h3>
              <div className={styles.platformCheckboxes}>
                {Object.entries(selectedPlatforms).map(
                  ([platform, isSelected]) => (
                    <label key={platform} className={styles.platformLabel}>
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => togglePlatform(platform)}
                        className={styles.platformCheckbox}
                      />
                      <span className={styles.platformName}>
                        {platform.charAt(0).toUpperCase() + platform.slice(1)}
                      </span>
                    </label>
                  )
                )}
              </div>
            </div>
          </section>

          {/* Loading State */}
          {isLoading && (
            <div className={styles.loadingContainer}>
              <div className={styles.spinner}></div>
              <p>Scraping data from selected platforms...</p>
            </div>
          )}

          {/* Results Section */}
          {searchResults.length > 0 && !isLoading && (
            <section className={styles.resultsSection}>
              <h2 className={styles.resultsTitle}>
                Results for &quot;{searchQuery}&quot; ({searchResults.length}{" "}
                found)
              </h2>

              <div className={styles.resultsGrid}>
                {searchResults.map((product) => (
                  <div key={product.id} className={styles.productCard}>
                    <div className={styles.platformBadge}>
                      {product.platform}
                    </div>

                    <div className={styles.productImage}>
                      <div className={styles.imagePlaceholder}>📦</div>
                    </div>

                    <div className={styles.productInfo}>
                      <h3 className={styles.productTitle}>{product.title}</h3>

                      <div className={styles.priceSection}>
                        <span className={styles.currentPrice}>
                          {product.price}
                        </span>
                        <span className={styles.originalPrice}>
                          {product.originalPrice}
                        </span>
                        <span className={styles.discount}>
                          {Math.round(
                            (1 -
                              parseInt(product.price.replace(/[^0-9]/g, "")) /
                                parseInt(
                                  product.originalPrice.replace(/[^0-9]/g, "")
                                )) *
                              100
                          )}
                          % off
                        </span>
                      </div>

                      <div className={styles.ratingSection}>
                        <span className={styles.rating}>
                          ⭐ {product.rating}
                        </span>
                        <span className={styles.reviews}>
                          ({product.reviews} reviews)
                        </span>
                      </div>

                      <button className={styles.viewButton}>
                        View on {product.platform}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Empty State */}
          {searchResults.length === 0 && !isLoading && searchQuery && (
            <div className={styles.emptyState}>
              <p>
                No results found for &quot;{searchQuery}&quot;. Try a different
                search term.
              </p>
            </div>
          )}
        </main>
      </div>
    </>
  );
}
