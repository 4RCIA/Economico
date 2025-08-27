import React from "react";
import "../styles/ProductTable.css";

const products = [
  { id: 1, name: "Laptop", price: 1200.0, date: "2023-10-26" },
  { id: 2, name: "Smartphone", price: 799.5, date: "2023-10-25" },
  { id: 3, name: "Headphones", price: 150.0, date: "2023-10-25" },
  { id: 4, name: "Headphones", price: 150.0, date: "2023-10-24" },
];

function ProductTable() {
  return (
    <div className="table-container">
      {/* Filtros */}
      <div className="filters">
        <div className="filter-group">
          <label>From</label>
          <input type="text" placeholder="2022/2011" />
        </div>
        <div className="filter-group">
          <label>To</label>
          <input type="text" placeholder="2023/2021" />
        </div>
        <button className="filter-btn">Filter</button>
        <button className="add-btn">Add</button>
      </div>

      {/* Tabla */}
      <table>
        <thead>
          <tr>
            <th>Products</th>
            <th>TotalPrice</th>
            <th>Date</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>${p.price.toFixed(2)}</td>
              <td>{p.date}</td>
              <td>
                <button className="edit-btn">Edit</button>
                <button className="delete-btn">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductTable;
