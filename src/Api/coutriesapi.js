import axios from "axios";

const api = axios.create({
  baseURL: "https://restcountries.com/v3.1",
});
// HTTP GET METHOD
export const getCountryData = () => {
  return api.get("/all?fields=name,population,region,capital,flags");
};

//get method  for individual country data
export const getCountryIndivisualData = (id) => {
  return api.get(
    `/name/${id}?fullText=true&fields=name,population,region,subregion,capital,tld,currencies,languages,borders,flags`
  );
};
