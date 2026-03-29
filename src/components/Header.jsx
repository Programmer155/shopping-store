const Header = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display transition-colors duration-300 ">
      <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center justify-between px-4 py-3">
          <h1 className="text-xl font-bold text-[#0d141b] dark:text-white tracking-tight">
            Store.
          </h1>

          <div className="flex items-center gap-3">
            <button className="relative p-2 text-[#0d141b] dark:text-white">
              <span className="material-symbols-outlined">
                shopping_bag
              </span>
              
            </button>

            <button className="p-2 text-[#0d141b] dark:text-white">
              <span className="material-symbols-outlined">
                menu
              </span>
            </button>
          </div>
        </div>

        <div className="px-4 pb-3">
          <label className="flex flex-col min-w-40 h-11 w-full">
            <div className="flex w-full flex-1 items-stretch rounded-xl h-full overflow-hidden shadow-sm">
              <div className="text-[#4c739a] flex items-center justify-center pl-4 bg-white dark:bg-gray-800">
                <span className="material-symbols-outlined text-[20px]">
                  search
                </span>
              </div>

              <input
                className="form-input flex w-full min-w-0 flex-1 border-none bg-white dark:bg-gray-800 text-[#0d141b] dark:text-white focus:outline-0 focus:ring-0 h-full placeholder:text-[#4c739a] px-3 text-sm font-normal"
                placeholder="Search products, brands..."
                type="text"
              />
            </div>
          </label>
        </div>
      </header>

    </div>
  );
};

export default Header;
