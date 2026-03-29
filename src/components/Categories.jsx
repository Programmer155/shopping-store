import { useState } from "react";

const categoryList = ["Electronics", "Fashion", "Home", "Beauty"];

const Categories = () => {
  const [showFilter, setShowFilter] = useState();
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [price, setPrice] = useState(500);
  const [sort, setSort] = useState("popular");

  const toggleCategory = (cat) => {
    setSelectedCategories((prev) =>
      prev.includes(cat)
        ? prev.filter((c) => c !== cat)
        : [...prev, cat]
    );
  };

  const resetFilters = () => {
    setSelectedCategories([]);
    setPrice(500);
    setSort("popular");
  };

  const applyFilters = () => {
    console.log({
      categories: selectedCategories,
      maxPrice: price,
      sort,
    });
    setShowFilter(false);
  };

  return (
    <div className="mt-6">
      {/* Header */}
      <div className="flex items-center justify-between px-4 mb-3">
        <h3 className="text-sm font-bold text-[#0d141b] dark:text-white uppercase tracking-wider">
          Categories
        </h3>

        <button
          onClick={() => setShowFilter(!showFilter)}
          className="flex items-center gap-1 text-primary text-xs font-semibold"
        >
          <span className="material-symbols-outlined text-[16px]">
            tune
          </span>
          Filter
        </button>
      </div>

      {/* Category Pills */}
      <div className="flex gap-2 px-4 overflow-x-auto no-scrollbar pb-2">
        <button className="flex h-9 shrink-0 items-center justify-center rounded-full bg-primary px-5 text-white">
          <p className="text-xs font-bold">All</p>
        </button>

        {categoryList.map((cat) => (
          <button
            key={cat}
            className="flex h-9 shrink-0 items-center justify-center rounded-full bg-white dark:bg-gray-800 border px-5"
          >
            <p className="text-xs">{cat}</p>
          </button>
        ))}
      </div>

      {/* Filter Panel */}
      {showFilter && (
        <div className="mx-4 mt-4 rounded-xl border bg-white dark:bg-gray-900 p-4 space-y-4 shadow-lg">
          {/* Category Filter */}
          <div>
            <p className="text-sm font-semibold mb-2">Categories</p>
            <div className="flex flex-wrap gap-2">
              {categoryList.map((cat) => (
                <button
                  key={cat}
                  onClick={() => toggleCategory(cat)}
                  className={`px-3 py-1 rounded-full text-xs border
                    ${
                      selectedCategories.includes(cat)
                        ? "bg-primary text-white border-primary"
                        : "bg-gray-100 dark:bg-gray-800"
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Price Filter */}
          <div>
            <p className="text-sm font-semibold mb-1">
              Max Price: ${price}
            </p>
            <input
              type="range"
              min="0"
              max="1000"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full"
            />
          </div>

          {/* Sort */}
          <div>
            <p className="text-sm font-semibold mb-1">Sort By</p>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="w-full rounded-lg border px-3 py-2 text-sm dark:bg-gray-800"
            >
              <option value="popular">Most Popular</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <button
              onClick={resetFilters}
              className="flex-1 rounded-lg border py-2 text-sm"
            >
              Reset
            </button>
            <button
              onClick={applyFilters}
              className="flex-1 rounded-lg border py-2 text-sm"
            >
              Apply
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Categories;
