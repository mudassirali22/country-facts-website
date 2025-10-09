import { NavLink } from "react-router-dom";
import { MdKeyboardArrowRight } from "react-icons/md";

const CountriesCards = ({ countries }) => {
  return (
    <li className="grid  gap-6 sm:grid-cols-2md:grid-cols-3 lg:grid-cols-4 p-6">
      {countries.map((country, index) => (
        <div
          key={index}
          className=" bg-gradient-to-r from-gray-100  to-slate-200  rounded-2xl shadow-lg hover:shadow-2xl  border-gray-100 overflow-hidden transition-all duration-500 hover:hover:scale-105"
        >
          {/* Flag image container */}
          <div className="relative h-40 overflow-hidden bg-gray-50">
            <img
              src={country.flags.svg}
              alt={country.name}
              className="w-full h-full object-cover"
            />

            {/* region badge */}
            <div className="absolute top-4 right-4 px-3 py-1 bg-white/95 backdrop-blur-sm text-gray-700 text-xs font-medium rounded-lg shadow-sm border border-gray-200">
              {country.region}
            </div>
          </div>

          {/* Content section */}
          <div className="p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-200">
              {country.name.common}
            </h2>

            {/* info layout */}
            <div className="space-y-3 mb-6">
              <div className="flex justify-between items-center py-1">
                <span className="text-sm text-gray-500 font-medium">
                  Capital
                </span>
                <span className="text-sm text-gray-900 font-semibold">
                  {country.capital}
                </span>
              </div>

              <div className="flex justify-between items-center py-1">
                <span className="text-sm text-gray-500 font-medium">
                  Population
                </span>
                <span className="text-sm text-gray-900 font-semibold">
                  {country.population.toLocaleString()}
                </span>
              </div>

              <hr className="border-gray-100" />
            </div>

            {/* CTA button */}
            <button className="w-full bg-gray-900 hover:bg-gray-800 text-white font-medium py-3 px-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2">
              <NavLink
                to={`/countries/${country.name.common}`}
                className="flex items-center gap-1"
              >
                <span>View Details </span>
                <span className="text-2xl pt-0.5">
                  <MdKeyboardArrowRight />
                </span>
              </NavLink>
            </button>
          </div>
        </div>
      ))}
    </li>
  );
};
export default CountriesCards;
