import React from "react";
import { Link } from "react-router-dom";
import AboutPage from "./AboutPage";

const HomePage = () => {
  return (
    <section className="bg-linear-to-l from-indigo-100 to-violet-200 ">
      
      <div className="container mx-auto px-6 py-20 flex flex-col md:flex-row items-center">
        {/* Left Content */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
            Explore the World with
            <span className="text-blue-400">WorldInfo</span>
          </h1>

          <p className=" mb-6 text-lg">
            Get accurate insights about countries, cultures, and global events
            in one place. Discover, learn, and stay updated.
          </p>

          <div className="flex justify-center md:justify-start space-x-4">
            <Link
              to="/countries"
              className="bg-blue-600 text-white hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              Explore Countries
            </Link>
            <Link
              to="/about"
              className="bg-gray-800  text-white hover:bg-gray-700 px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              Learn More
            </Link>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex-1 mt-10 md:mt-0 flex justify-center">
          <img
            src="/Earth-Travel-World-PNG-Photo.png"
            alt="World Map"
            className="rounded-xl  "
          />
        </div>
      </div>

      {/* About Copmonent */}
      <AboutPage />
    </section>
  );
};

export default HomePage;
