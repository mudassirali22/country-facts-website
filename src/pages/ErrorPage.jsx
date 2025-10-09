import React from "react";
import { useNavigate, useRouteError } from "react-router-dom";

const ErrorPage = () => {
  const error = useRouteError();
  const navigate = useNavigate();
  return (
    <>
      <div className="flex  pt-50 flex-col m-auto items-center text-2xl">
        <h1> {error.data}</h1>
        <p className="font-bold">{error.status}</p>
        <p>{error.statusText}</p>
        <p>opppss.....</p>
        <p>"Something went wrong..."</p>
        <button
          onClick={() => navigate(-1)}
          className="mt-5 py-2 px-5 cursor-pointer rounded-2xl text-white bg-gray-800"
        >
          Go Back
        </button>
      </div>
    </>
  );
};

export default ErrorPage;
