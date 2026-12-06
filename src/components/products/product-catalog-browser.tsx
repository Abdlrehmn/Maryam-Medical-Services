"use client";

import { useMemo, useState } from "react";
import { RotateCcw, Search } from "lucide-react";
import { categories, productTypes, products } from "@/features/catalog/catalog-data";
import { ProductGrid } from "@/components/products/product-card";

const pageSize = 9;

export function ProductCatalogBrowser({ categorySlug, showCategoryFilter = true }: { categorySlug?: string; showCategoryFilter?: boolean }) {
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState(categorySlug ?? "all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [sortBy, setSortBy] = useState("name");
  const [visibleCount, setVisibleCount] = useState(pageSize);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    const matches = products.filter((product) => {
      const category = categories.find((entry) => entry.slug === product.categorySlug);
      const matchesQuery = !normalizedQuery || `${product.name} ${product.description} ${category?.name ?? ""}`.toLocaleLowerCase().includes(normalizedQuery);
      const matchesCategory = categoryFilter === "all" || product.categorySlug === categoryFilter;
      const matchesType = typeFilter === "all" || product.type === typeFilter;
      return matchesQuery && matchesCategory && matchesType;
    });

    return matches.sort((first, second) => {
      if (sortBy === "name-desc") return second.name.localeCompare(first.name);
      if (sortBy === "category") {
        const firstCategory = categories.find((entry) => entry.slug === first.categorySlug)?.name ?? "";
        const secondCategory = categories.find((entry) => entry.slug === second.categorySlug)?.name ?? "";
        return firstCategory.localeCompare(secondCategory) || first.name.localeCompare(second.name);
      }
      return first.name.localeCompare(second.name);
    });
  }, [categoryFilter, query, sortBy, typeFilter]);

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const isFiltered = Boolean(query) || categoryFilter !== (categorySlug ?? "all") || typeFilter !== "all" || sortBy !== "name";

  function clearFilters() {
    setQuery("");
    setCategoryFilter(categorySlug ?? "all");
    setTypeFilter("all");
    setSortBy("name");
    setVisibleCount(pageSize);
  }

  return (
    <div className="catalog-browser">
      <div className="catalog-browser__controls">
        <label className="catalog-browser__search"><Search aria-hidden="true" size={17} /><span className="sr-only">Search products</span><input onChange={(event) => { setQuery(event.target.value); setVisibleCount(pageSize); }} placeholder="Search equipment, parts or supplies" type="search" value={query} /></label>
        {showCategoryFilter && <label className="catalog-browser__select"><span className="sr-only">Filter by category</span><select onChange={(event) => { setCategoryFilter(event.target.value); setVisibleCount(pageSize); }} value={categoryFilter}><option value="all">All categories</option>{categories.map((category) => <option key={category.slug} value={category.slug}>{category.name}</option>)}</select></label>}
        <label className="catalog-browser__select"><span className="sr-only">Filter by product type</span><select onChange={(event) => { setTypeFilter(event.target.value); setVisibleCount(pageSize); }} value={typeFilter}><option value="all">All product types</option>{productTypes.map((type) => <option key={type.value} value={type.value}>{type.label}</option>)}</select></label>
        <label className="catalog-browser__select catalog-browser__select--sort"><span className="sr-only">Sort products</span><select onChange={(event) => setSortBy(event.target.value)} value={sortBy}><option value="name">Name A to Z</option><option value="name-desc">Name Z to A</option><option value="category">Category</option></select></label>
      </div>
      <div className="catalog-browser__summary"><p aria-live="polite">Showing <strong>{visibleProducts.length}</strong> of <strong>{filteredProducts.length}</strong> sample {filteredProducts.length === 1 ? "product" : "products"}</p>{isFiltered && <button className="catalog-browser__clear" onClick={clearFilters} type="button"><RotateCcw aria-hidden="true" size={14} /> Clear filters</button>}</div>
      {visibleProducts.length ? <ProductGrid label="Filtered sample products" products={visibleProducts} /> : <div className="catalog-empty-state"><Search aria-hidden="true" size={24} /><h2>No examples match those filters</h2><p>Try a different search or clear the filters to browse all illustrative product types.</p><button className="button-secondary" onClick={clearFilters} type="button">Clear filters</button></div>}
      {visibleCount < filteredProducts.length && <div className="catalog-browser__more"><button className="button-outline" onClick={() => setVisibleCount((count) => count + pageSize)} type="button">Load more examples <span>({filteredProducts.length - visibleCount} remaining)</span></button></div>}
      <p className="catalog-disclaimer">All listings are illustrative examples. MMS has not confirmed inventory, specifications, compatibility, prices or availability.</p>
    </div>
  );
}
