import React, { useEffect, useState } from "react";
import { getCountryData } from "../Api/coutriesapi";
import CountriesCards from "../components/CountriesCards";
import { SearchAndFilter } from "../components/SearchAndFilter";
import Loader from "../components/Loader";

const CountryPage = () => {

  const [countries, setCountries] = useState([]);
  const [search, setsearch] = useState("");
  const [filter, setfilter] = useState("All");
  const [sortOrder, setSortOrder] = useState(""); 
  
  const apiData = async () => {
      try {
        const res = await getCountryData();
        const filteredData = res.data.filter(
        (remove) =>
          remove.name.common !== import.meta.env.VITE_REMOVED
      );
        setCountries(filteredData);
      } catch (error) {
        console.error("Error fetching countries:", error);
      }
    };

  useEffect(() => {  
    apiData();
  }, []);

  /// code of  search
  const searchFilter = (country) => {
    if (search) {
      return country.name.common.toLowerCase().includes(search.toLowerCase());
    }
    return true;
  };

  //code of  filter
  const filterRegion = (country) => {
    if (filter === "All") return true;
    return country.region === filter;
  };

  // combine search + filter
  let filteredData = countries.filter(
    (country) => searchFilter(country) && filterRegion(country)
  );

  //code of  sorting
  if (sortOrder === "asc") {
    filteredData = [...filteredData].sort((a, b) =>
      a.name.common.localeCompare(b.name.common)
    );

  } else if (sortOrder === "desc") {
    filteredData = [...filteredData].sort((a, b) =>
      b.name.common.localeCompare(a.name.common)
    );
  }

  // code of loader
  if (countries.length === 0) {
    return <Loader />;
  }
 
  return (
    <>
    <div className="w-[90%] m-auto">
      <SearchAndFilter
        search={search}
        setsearch={setsearch}
        filter={filter}
        setfilter={setfilter}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
      />
      </div>
      <ul className="bg-linear-to-l from-indigo-100 to-violet-200 sm:pt-60 md:pt-40 pt-55 text-gray-100 shadow-md">
        <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">🌍 Country Facts</h1>
      <CountriesCards countries={filteredData} />
      </ul>
    </>
  );
};

export default CountryPage;
