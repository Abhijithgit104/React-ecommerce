import React, { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import styles from "../../styles/cart.module.css";

function CartPage() {
   const { cartItems } = useContext(CartContext);

  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className={styles.container}>
      <div className={styles.items}>
        <h2>My Cart ({cartItems.length})</h2>
        {cartItems.length === 0 ? (
          <p>Your cart is empty</p>
        ) : (
          cartItems.map((item) => (
            <div className={styles.card} key={item.id}>
              <img src={item.image} alt={item.title} />
              <div>
                <h3>{item.title}</h3>
                <p className={styles.price}>₹ {item.price}</p>
              </div>
            </div>
          ))
        )}
      </div>

      <div className={styles.summary}>
        <h3>Price Details</h3>
        <p>Total Items: {cartItems.length}</p>
        <p>Total Price: ₹ {total.toFixed(2)}</p>
        <button className={styles.checkoutBtn}>Place Order</button>
      </div>
    </div>
  );
}

export default CartPage;
