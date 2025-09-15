import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import styles from "../../styles/productlist.module.css";

function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((data) => setProducts(data));
  }, []);

  return (
    <div className={styles.container}>
      {products.map((p) => (
        <div key={p.id} className={styles.card}>
          <img src={p.image} alt={p.title} />
          <NavLink to={`/products/${p.id}`} className={styles.title}>
            {p.title}
          </NavLink>
          <p className={styles.price}>₹ {p.price}</p>
          <p className={styles.category}>{p.category}</p>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
