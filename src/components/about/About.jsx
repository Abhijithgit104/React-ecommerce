import styles from "../../styles/about.module.css";

function About() {
  return (
    <div className={styles.aboutContainer}>
      <h1>About Us</h1>
      <p>
        Welcome to <strong>MyStore</strong> – your one-stop destination for
        quality products at the best prices. We aim to bring you the latest
        collections in <b>fashion, electronics, home appliances, groceries,</b>{" "}
        and more, all from trusted brands.
      </p>

      <h2>Our Mission</h2>
      <p>
        Our mission is to make online shopping <b>simple, secure, and enjoyable</b> 
        for everyone. We focus on providing top-notch customer support and fast 
        delivery so that you get what you need, when you need it.
      </p>

      <h2>Why Choose Us?</h2>
      <ul>
        <li>✅ Wide range of authentic products</li>
        <li>✅ Affordable prices with exciting offers</li>
        <li>✅ Fast and secure delivery</li>
        <li>✅ 24/7 customer support</li>
      </ul>

      <h2>Contact</h2>
      <p>
        Got questions? Reach out to us at{" "}
        <a href="mailto:support@mystore.com">support@mystore.com</a> or call us
        at <b>+91 98765 43210</b>.
      </p>
    </div>
  );
}

export default About;
