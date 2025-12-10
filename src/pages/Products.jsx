import { useContext, useMemo, useCallback, useState } from "react";
import { FilterContext } from "../context/FilterContext";
import { products } from "../data/products";

export default function Products() {
  const { search, setSearch, category, setCategory, price, setPrice } =
    useContext(FilterContext);

  const [page, setPage] = useState(1);
  const itemsPerPage = 5;

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchCategory = category
        ? product.category === category
        : true;

      const matchPrice = price ? product.price <= price : true;

      return matchSearch && matchCategory && matchPrice;
    });
  }, [search, category, price]);

  const currentPageData = useMemo(() => {
    const start = (page - 1) * itemsPerPage;
    return filteredProducts.slice(start, start + itemsPerPage);
  }, [page, filteredProducts]);

  const handleSearch = useCallback((e) => {
    setSearch(e.target.value);
    setPage(1);
  }, []);

  const handleCategory = useCallback((e) => {
    setCategory(e.target.value);
    setPage(1);
  }, []);

  const handlePrice = useCallback((e) => {
    setPrice(e.target.value);
    setPage(1);
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Products</h1>

      <div className="flex gap-4 my-4">
        <input
          placeholder="Search..."
          className="border p-2"
          onChange={handleSearch}
        />

        <select className="border p-2" onChange={handleCategory}>
          <option value="">All</option>
          <option value="Electronics">Electronics</option>
          <option value="Fashion">Fashion</option>
          <option value="Furniture">Furniture</option>
        </select>

        <input
          type="number"
          placeholder="Max Price"
          className="border p-2"
          onChange={handlePrice}
        />
      </div>

      <table className="border w-full">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2">Name</th>
            <th>Category</th>
            <th>Price</th>
          </tr>
        </thead>
        <tbody>
          {currentPageData.map((p) => (
            <tr key={p.id} className="border-t">
              <td className="p-2">{p.name}</td>
              <td>{p.category}</td>
              <td>₹{p.price}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex gap-2 mt-4">
        {Array.from(
          { length: Math.ceil(filteredProducts.length / itemsPerPage) },
          (_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className="border px-3 py-1"
            >
              {i + 1}
            </button>
          )
        )}
      </div>
    </div>
  );
}
