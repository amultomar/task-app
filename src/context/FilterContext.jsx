import { createContext, useState } from "react";

export const FilterContext = createContext();

export const FilterProvider = ({ children }) => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");

  return (
    <FilterContext.Provider
      value={{ search, setSearch, category, setCategory, price, setPrice }}
    >
      {children}
    </FilterContext.Provider>
  );
};
