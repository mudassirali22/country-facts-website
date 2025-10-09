import React from "react";
import "./App.css";
import { createBrowserRouter ,RouterProvider} from "react-router-dom";
import AppLayout from "./AppLayout/AppLayout";
import ContactPage from "./pages/ContactPage";
import AboutPage from "./pages/AboutPage";
import CountryPage from "./pages/CountryPage";
import HomePage from "./pages/HomePage";
import ErrorPage from "./pages/ErrorPage";
import CountryDetails from "./pages/CountryDetails";

function App() {

  const routes = createBrowserRouter([
    {
      path: "/",
      element: <AppLayout />,
      errorElement:<ErrorPage/>,

      children: [
        { path: "/", element: <HomePage /> },

        { path: "errorPage", element: <ErrorPage /> },

        { path: "countries", element: <CountryPage /> },

        { path: "countries/:id", element: <CountryDetails /> },

        { path: "about", element: <AboutPage /> },
        
        { path: "contact", element: <ContactPage /> },
      ],
    },
  ]);

  return(
    
    <RouterProvider router={routes}></RouterProvider>
   
  )
}

export default App;
