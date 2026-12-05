import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Minus, Plus, SlidersHorizontal } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import {
  CATEGORIES,
  COLORS,
  PRODUCTS,
  SIZES,
  STYLES,
  formatPrice,
} from '../data/products';

const MIN_PRICE = 400;
const MAX_PRICE = 2700;

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All Products';

  const [selectedCategory, setSelectedCategory] = useState(
    CATEGORIES.includes(initialCategory) ? initialCategory : 'All Products'
  );
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('');
  const [sortBy, setSortBy] = useState('recommended');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const [openAccordions, setOpenAccordions] = useState({
    price: true,
    color: false,
    size: false,
    style: false,
  });

  const toggleAccordion = (key) => {
    setOpenAccordions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    if (cat === 'All Products') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  const resetFilters = () => {
    setSelectedCategory('All Products');
    setMaxPrice(MAX_PRICE);
    setSelectedColor('');
    setSelectedSize('');
    setSelectedStyle('');
    setSearchParams({});
  };

  const filteredProducts = useMemo(() => {
    const list = PRODUCTS.filter((p) => {
      if (selectedCategory !== 'All Products' && p.category !== selectedCategory) {
        return false;
      }
      if (p.price > maxPrice) return false;
      if (selectedColor && p.color !== selectedColor) return false;
      if (selectedSize && p.size !== selectedSize) return false;
      if (selectedStyle && p.style !== selectedStyle) return false;
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === 'name-asc') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [selectedCategory, maxPrice, selectedColor, selectedSize, selectedStyle, sortBy]);

  const hasActiveFilters =
    selectedCategory !== 'All Products' ||
    maxPrice < MAX_PRICE ||
    selectedColor ||
    selectedSize ||
    selectedStyle;

  return (
    <main className="shop-page">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>&rsaquo;</span>
          <span>{selectedCategory}</span>
        </nav>

        <div className="shop-layout">
          {/* LEFT SIDEBAR */}
          <aside className={`shop-sidebar ${mobileFiltersOpen ? 'open' : ''}`}>
            <div>
              <h2 className="sidebar-heading">Browse by</h2>
              <ul className="category-list">
                {CATEGORIES.map((cat) => (
                  <li key={cat}>
                    <button
                      type="button"
                      className={`category-btn ${
                        selectedCategory === cat ? 'active' : ''
                      }`}
                      onClick={() => handleCategoryChange(cat)}
                    >
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="sidebar-heading">Filter by</h2>

              {/* Price Filter */}
              <div className="filter-accordion-item">
                <button
                  type="button"
                  className="filter-accordion-trigger"
                  onClick={() => toggleAccordion('price')}
                >
                  <span>Price</span>
                  {openAccordions.price ? <Minus size={14} /> : <Plus size={14} />}
                </button>
                {openAccordions.price && (
                  <div className="filter-accordion-body">
                    <input
                      type="range"
                      min={MIN_PRICE}
                      max={MAX_PRICE}
                      step={50}
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(Number(e.target.value))}
                      className="price-range-slider"
                      aria-label="Maximum price"
                    />
                    <div className="price-range-labels">
                      <span>{formatPrice(MIN_PRICE)}</span>
                      <span>{formatPrice(maxPrice)}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Color Filter */}
              <div className="filter-accordion-item">
                <button
                  type="button"
                  className="filter-accordion-trigger"
                  onClick={() => toggleAccordion('color')}
                >
                  <span>Color</span>
                  {openAccordions.color ? <Minus size={14} /> : <Plus size={14} />}
                </button>
                {openAccordions.color && (
                  <div className="filter-accordion-body">
                    <div className="filter-chip-list">
                      {COLORS.map((color) => (
                        <button
                          key={color}
                          type="button"
                          className={`filter-chip ${
                            selectedColor === color ? 'active' : ''
                          }`}
                          onClick={() =>
                            setSelectedColor((prev) => (prev === color ? '' : color))
                          }
                        >
                          {color}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Size Filter */}
              <div className="filter-accordion-item">
                <button
                  type="button"
                  className="filter-accordion-trigger"
                  onClick={() => toggleAccordion('size')}
                >
                  <span>Size</span>
                  {openAccordions.size ? <Minus size={14} /> : <Plus size={14} />}
                </button>
                {openAccordions.size && (
                  <div className="filter-accordion-body">
                    <div className="filter-chip-list">
                      {SIZES.map((size) => (
                        <button
                          key={size}
                          type="button"
                          className={`filter-chip ${
                            selectedSize === size ? 'active' : ''
                          }`}
                          onClick={() =>
                            setSelectedSize((prev) => (prev === size ? '' : size))
                          }
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Style Filter */}
              <div className="filter-accordion-item">
                <button
                  type="button"
                  className="filter-accordion-trigger"
                  onClick={() => toggleAccordion('style')}
                >
                  <span>Style</span>
                  {openAccordions.style ? <Minus size={14} /> : <Plus size={14} />}
                </button>
                {openAccordions.style && (
                  <div className="filter-accordion-body">
                    <div className="filter-chip-list">
                      {STYLES.map((style) => (
                        <button
                          key={style}
                          type="button"
                          className={`filter-chip ${
                            selectedStyle === style ? 'active' : ''
                          }`}
                          onClick={() =>
                            setSelectedStyle((prev) => (prev === style ? '' : style))
                          }
                        >
                          {style}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  style={{
                    marginTop: '14px',
                    fontSize: '0.82rem',
                    color: 'var(--brown-700)',
                    textDecoration: 'underline',
                  }}
                >
                  Clear all filters
                </button>
              )}
            </div>
          </aside>

          {/* PRODUCT GRID AREA */}
          <div>
            <div className="shop-topbar">
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <button
                  type="button"
                  className="mobile-filter-toggle"
                  onClick={() => setMobileFiltersOpen((prev) => !prev)}
                >
                  <SlidersHorizontal size={15} />
                  <span>{mobileFiltersOpen ? 'Hide Filters' : 'Filters'}</span>
                </button>
                <span>{filteredProducts.length} products</span>
              </div>

              <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span>Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="shop-sort-select"
                >
                  <option value="recommended">Recommended</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name-asc">Name: A to Z</option>
                </select>
              </label>
            </div>

            {filteredProducts.length === 0 ? (
              <div
                style={{
                  backgroundColor: 'var(--white)',
                  borderRadius: 'var(--radius-md)',
                  padding: '48px 24px',
                  textAlign: 'center',
                  color: 'var(--text-muted)',
                }}
              >
                <p style={{ marginBottom: '16px' }}>
                  No handmade pieces match your current filters.
                </p>
                <button
                  type="button"
                  className="btn-pill-dark"
                  onClick={resetFilters}
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="shop-products-grid">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
