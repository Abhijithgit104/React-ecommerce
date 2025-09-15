import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { CartContext } from "../../context/CartContext";
import styles from "../../styles/productdetail.module.css";

function ProductDetail() {
  const { productId } = useParams();
  const [product, setProduct] = useState({});
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${productId}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [productId]);

  const handleAdd = () => {
    addToCart(product);
    alert(" Added to Cart successfully!");
  };

  return (
    <div className={styles.container}>
      <div className={styles.imageBox}>
        <img src={product.image} alt={product.title} />
      </div>
      <div className={styles.details}>
        <h2>{product.title}</h2>
        <p className={styles.price}>₹ {product.price}</p>
        <p>{product.description}</p>
        <button className={styles.addBtn} onClick={handleAdd}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductDetail;
