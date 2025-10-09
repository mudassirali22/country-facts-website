import React from "react";

export const SearchAndFilter = ({
  search,
  setsearch,
  filter,
  setfilter,
  sortOrder,
  setSortOrder,
}) => {
  
  return (
    <div className="relative flex top-3 justify-center  px-4 sm:px-6 lg:px-8">
      {/* Main container */}
      <div className="px-6 sm:px-10 py-4 sm:py-5 shadow-gray-400  bg-linear-to-l from-indigo-400 to-violet-400  shadow-none  absolute rounded-[50px] md:shadow-2xl w-full max-w-md sm:max-w-2xl lg:max-w-4xl">
        <div className="flex flex-col md:flex-row justify-center md:justify-between gap-4 sm:gap-6 items-center">
          {/* search bar */}
          <div className="w-full md:w-1/3">
            <input
              className="w-full px-4 sm:px-6 py-2 sm:py-3 text-gray-100 border border-white rounded-2xl shadow-inner focus:outline-none focus:ring-blue-500/50 focus:border-gray-800 transition-all duration-300 placeholder-gray-100"
              type="search"
              placeholder=" Search countries..."
              value={search}
              onChange={(e) => setsearch(e.target.value)}
            />
          </div>

          {/* filter dropdown */}
          <select
            value={filter}
            onChange={(e) => setfilter(e.target.value)}
            className="w-full md:w-1/4 px-6 py-3  text-white border  rounded-2xl  focus:outline-none  focus:border-gray-800 transition-all duration-300  cursor-pointer"
          >
            <option className="bg-gray-500">All</option>
            <option className="bg-gray-500">Asia</option>
            <option className="bg-gray-500">Europe</option>
            <option className="bg-gray-500">Africa</option>
            <option className="bg-gray-500">Oceania</option>
            <option className="bg-gray-500">Americas</option>
          </select>

          {/* sort buttons */}
          <div className="flex gap-3 w-full md:w-auto justify-center">
            <button
              onClick={() => setSortOrder("asc")}
              className={`px-3 py-2 rounded-2xl cursor-pointer  font-medium transition-all duration-300 ${
                sortOrder === "asc"
                  ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-500/25 scale-105 transform"
                  : "  bg-gray-700 text-gray-100  hover:scale-105 transform"
              }`}
            >
              Sort A-Z
            </button>

            <button
              onClick={() => setSortOrder("desc")}
              className={`px-3 py-2 rounded-2xl font-medium cursor-pointer transition-all duration-300 ${
                sortOrder === "desc"
                  ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-500/25 scale-105 transform"
                  : "bg-gray-700 text-gray-100  hover:scale-105 transform"
              }`}
            >
              Sort Z-A
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
