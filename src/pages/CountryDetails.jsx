import React, { useEffect, useState } from "react";
import { NavLink, useParams } from "react-router-dom";
import { getCountryIndivisualData } from "../Api/coutriesapi";
import { MdKeyboardArrowLeft } from "react-icons/md";
import { HiOutlineInformationCircle } from "react-icons/hi";
import { HiOutlineMap } from "react-icons/hi";
import { FcGlobe } from "react-icons/fc";
import { MdOutlineAttachMoney } from "react-icons/md";
import Loader from "../components/Loader";

const CountryDetails = () => {
  const [details, setDetails] = useState(null);
  const params = useParams();

  const detailsApiData = async () => {
    const res = await getCountryIndivisualData(params.id);
    setDetails(res.data[0]);
  };

  useEffect(() => {
    detailsApiData();
  }, []);

  if (!details) return <Loader />;

  return (
    <div className="min-h-screen  bg-linear-to-l from-indigo-100 to-violet-200  py-12 px-4  sm:px-6 lg:px-8">
      
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="mb-8">
          <NavLink
            to="/countries"
            className="inline-flex items-center  text-gray-600 hover:text-gray-900 font-medium transition-colors duration-200"
          >
            <span className="text-2xl">
              <MdKeyboardArrowLeft />
            </span>
            Back to Countries
          </NavLink>
        </div>

        {/* Main Content Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Hero Section with Flag */}
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 p-8 text-white">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h1 className="text-4xl font-bold mb-2">
                  {details.name.official}
                </h1>
                <p className="text-xl text-gray-300 mb-4">
                  {details.name.common}
                </p>
                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium">Country Profile</span>
                </div>
              </div>
              {/* Flag */}
              <div className="flex justify-center lg:justify-end">
                <div className="relative">
                  <img
                    src={details.flags.svg}
                    alt={details.name.common}
                    className=" w-full h-40 sm:h-60 object-cover rounded-xl shadow-2xl "
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Details Grid */}
          <div className="p-5">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Basic Information */}
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-1 ">
                  <span className="text-xl">
                    <HiOutlineInformationCircle />
                  </span>
                  Basic Information
                </h3>

                <div className="space-y-3">
                  <div>
                    <span className="text-sm font-medium text-gray-500">
                      Common Name
                    </span>
                    <p className="text-gray-900 font-medium">
                      {details.name.common}
                    </p>
                  </div>

                  <div>
                    <span className="text-sm font-medium text-gray-500">
                      Native Names
                    </span>
                    <p className="text-gray-900 font-medium">
                      {Object.keys(details.name.nativeName)
                        .map((keys) => details.name.nativeName[keys].common)
                        .join(" , ")}
                    </p>
                  </div>

                  <div>
                    <span className="text-sm font-medium text-gray-500">
                      Capital
                    </span>
                    <p className="text-gray-900 font-medium">
                      {details.capital}
                    </p>
                  </div>
                </div>
              </div>

              {/* Geography */}
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <FcGlobe />
                  Geography
                </h3>
                <div className="space-y-3">
                  <div>
                    <span className="text-sm font-medium text-gray-500">
                      Region
                    </span>
                    <p className="text-gray-900 font-medium">
                      {details.region} ({details.subregion})
                    </p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-500">
                      Population
                    </span>
                    <p className="text-gray-900 font-medium text-lg">
                      {details.population.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>

              {/* Culture & Economy */}
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <MdOutlineAttachMoney />
                  Culture & Economy
                </h3>
                <div className="space-y-3">
                  <div>
                    <span className="text-sm font-medium text-gray-500">
                      Languages
                    </span>
                    <p className="text-gray-900 font-medium">
                      {Object.values(details.languages).join(", ")}
                    </p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-500">
                      Currencies
                    </span>
                    <p className="text-gray-900 font-medium">
                      {Object.keys(details.currencies)
                        .map((key) => details.currencies[key].name)
                        .join(", ")}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Borders Section */}
            <div className="mt-8 bg-gray-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <HiOutlineMap />
                Borders
              </h3>

              <div className="flex flex-wrap gap-2">
                {details.borders
                  .join(", ")
                  .split(", ")
                  .map((border, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors duration-200"
                    >
                      {border}
                    </span>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CountryDetails;
