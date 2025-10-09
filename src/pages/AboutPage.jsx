import React from "react";
import countryFacts from "../Api/countryFacts.json";
import { NavLink } from "react-router-dom";

const AboutPage = () => {
  
  return (
    <div className="min-h-screen bg-linear-to-l from-indigo-100 to-violet-200 flex flex-col items-center ">
      <div className="shadow-lg rounded-2xl p-10">
        <h1 className="text-4xl font-bold text-gray-800 mb-6 text-center">
          About World Info 🌍
        </h1>
        <p className="text-lg text-gray-950 leading-relaxed mb-6">
          Welcome to <span className="font-semibold">World Info</span> — your
          one-stop destination for learning about countries across the globe.
          Our goal is to provide up-to-date and reliable facts about nations,
          including their history, culture, geography, and current status.
          Whether you're a student, traveler, or simply curious, this platform
          gives you quick access to essential information.
        </p>

        {/* Countries Grid */}
        <section className="py-10  ">
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 ">
            {countryFacts.map((country) => {
              const { id, flag, facts, name, capital, region } = country;
              {/* Cards */}
              return (
                <li
                  key={id}
                  className="bg-gray-100  shadow-2xl hover:shadow-2xl transition duration-300 overflow-hidden flex flex-col rounded-lg"
                >
                  <img
                    src={flag}
                    alt={`Flag of ${name}`}
                    className="w-full h-40 object-cover"
                  />

                  {/* Info */}
                  <div className="p-3 flex flex-col flex-grow text-sm text-black">
                    <h2 className="text-xl font-bold  mb-2">{name}</h2>
                    <p className="text-sm mb-1">
                      <span className="font-semibold">Capital:</span> {capital}
                    </p>
                    <p className="text-sm mb-3">
                      <span className="font-semibold">Region:</span>
                      {region}
                    </p>

                    {/* Facts */}
                    <ul className="text-sm mb-4">
                      <span className="font-semibold">Facts : </span>
                      {facts}
                    </ul>

                    {/* Button */}
                    <NavLink
                      to="/countries"
                      className="mt-auto bg-gray-800 text-white px-4 py-2 rounded-xl hover:bg-gray-600 transition text-center font-medium"
                    >
                      Explore More
                    </NavLink>
                  </div>
                </li>
              );

            })}
          </ul>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;
