import Head from "next/head";
import { useState } from "react";
import styles from "@/styles/Home.module.css";
import { getBestProducts } from "@/Actions/Controllers/ProductsController";
import Link from "next/link";
import Image from "next/image";
export default function Home() {
  const [name, setname] = useState("");
  const [specifications, setspecifications] = useState("");
  const [lowerPrice, setlowerPrice] = useState("");
  const [upperPrice, setupperPrice] = useState("");
  const [recommendation, setrecommendation] = useState("");
  const [recommendedlink, setrecommendedlink] = useState("");
  const [failedPlatforms, setFailedPlatforms] = useState([]);

  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedPlatforms, setSelectedPlatforms] = useState({
    amazon: true,
    flipkart: true,
    myntra: true,
  });

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!name.trim() && !specifications.trim()) return;
    console.log(name, specifications, lowerPrice, upperPrice);
    try {
      setIsLoading(true);
      // Pass formData to your API call
      const response = await getBestProducts({
        name,
        specifications,
        selectedPlatforms,
        lowerPrice,
        upperPrice,
      });
      console.log("Response from getBestProducts:", response);

      const mockResults = [
        {
          id: 1,
          platform: "Amazon",
          name: `${name} - Premium Quality`,
          price: 2999,
          originalPrice: 3999,
          discount: "25% off",
          rating: 4.5,
          totalReviews: 1250,
          image: "/placeholder-product.jpg",
          link: "#",
        },
        {
          id: 2,
          platform: "Flipkart",
          name: `${name} - Best Seller`,
          price: 2799,
          originalPrice: 3799,
          discount: "26% off",
          rating: 4.3,
          totalReviews: 890,
          image: "/placeholder-product.jpg",
          link: "#",
        },
      ];

      setSearchResults(response.data.data.bestProducts || mockResults);
      setrecommendation(response.data.data.finalRecommendation);
      setrecommendedlink(response.data.data.finalRecommendatedLink);
      setFailedPlatforms(response.data.failedPlatforms);
    } catch (e) {
      console.error("Error fetching products:", e);
    } finally {
      setIsLoading(false);
    }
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
        <title>PriceHop - Product Price & Review Comparison</title>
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
                <div className={styles.inputGroup}>
                  <div className={styles.inputItems}>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setname(e.target.value)}
                      placeholder="Product Name"
                      className={styles.searchInput}
                      disabled={isLoading}
                    />

                    <input
                      type="text"
                      value={specifications}
                      onChange={(e) => setspecifications(e.target.value)}
                      placeholder="Specifications"
                      className={styles.searchInput}
                      disabled={isLoading}
                    />
                  </div>

                  <div className={styles.inputItems}>
                    <input
                      type="text"
                      value={lowerPrice}
                      onChange={(e) => setlowerPrice(e.target.value)}
                      placeholder="Min price"
                      className={styles.searchInput}
                      disabled={isLoading}
                    />

                    <input
                      type="text"
                      value={upperPrice}
                      onChange={(e) => setupperPrice(e.target.value)}
                      placeholder="Max price"
                      className={styles.searchInput}
                      disabled={isLoading}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className={styles.searchButton}
                  disabled={isLoading || (!name.trim() && !specifications.trim)}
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

            {failedPlatforms.length > 0 && (
              <div className={styles.errorContainer}>
                <h4>⚠️ Some platforms couldn’t be fetched:</h4>
                  {failedPlatforms.map((platform, i) => (
                    <p key={i}>
                      <strong>{platform}</strong>
                    </p>
                  ))}
              </div>
            )}
          </section>

          {/* Loading State */}
          {isLoading && (
            <div className={styles.loadingContainer}>
              <div className={styles.spinner}></div>
              <p>Scraping data from selected platforms...</p>
            </div>
          )}

          {/*AI-RECOMMENDATION*/}
          {recommendation?.length > 0 && !isLoading && (
            <section className={styles.recommendation}>
              <p className={styles.rec}>Recommendation</p>
              <p>{recommendation}</p>
              <Link href={recommendedlink} target="_blank">
                <button className={styles.recbtn}>View Product</button>
              </Link>
            </section>
          )}

          {/* Results Section */}
          {searchResults?.length > 0 && !isLoading && (
            <section className={styles.resultsSection}>
              <h2 className={styles.resultsTitle}>
                Results for &quot;{name}&quot; ({searchResults.length} found)
              </h2>

              <div className={styles.resultsGrid}>
                {searchResults.map((product, index) => (
                  <div key={index} className={styles.productCard}>
                    <div className={styles.platformBadge}>
                      {product.platform}
                    </div>

                    <div className={styles.productImage}>
                      <Image
                        src={product.image}
                        alt={product.name}
                        width={100}
                        height={100}
                      />
                    </div>

                    <div className={styles.productInfo}>
                      <h3 className={styles.productTitle}>{product.name}</h3>

                      <div className={styles.priceSection}>
                        {product.price !== 0 && product.originalPrice !== 0 ? (
                          <>
                            <span className={styles.currentPrice}>
                              ₹{product.price}
                            </span>
                            <span className={styles.originalPrice}>
                              ₹{product.originalPrice}
                            </span>
                            {product.discount && (
                              <span className={styles.discount}>
                                {product.discount}
                              </span>
                            )}
                          </>
                        ) : product.price !== 0 ? (
                          <span className={styles.currentPrice}>
                            ₹{product.price}
                          </span>
                        ) : product.originalPrice !== 0 ? (
                          <span className={styles.originalPrice}>
                            ₹{product.originalPrice}
                          </span>
                        ) : (
                          <span className={styles.currentPrice}>
                            Coming soon..
                          </span>
                        )}
                      </div>

                      <div className={styles.ratingSection}>
                        <span className={styles.rating}>
                          ⭐ {product.rating}
                        </span>
                        <span className={styles.reviews}>
                          ({product.totalReviews} reviews)
                        </span>
                      </div>

                      <Link href={product.link} target="_blank">
                        <button className={styles.viewButton}>
                          View on {product.platform}
                        </button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Empty State */}
          {/* {searchResults?.length === 0 && !isLoading && name && (
            <div className={styles.emptyState}>
              <p>
                No results found for &quot;{name}&quot;. Try a different
                search term.
              </p>
            </div>
          )} */}
        </main>
      </div>
    </>
  );
}
