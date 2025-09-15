import styles from "../../styles/contact.module.css"
function Contact() {
  return (
    <div className={styles.Container}>
      <h1>Contact Us</h1>
      <ul>
        <li>Email: support@myapp.com</li>
        <li>Phone: +91 98765 43210</li>
        <li>Address: Kochi, Kerala, India</li>
      </ul>
    </div>
  );
}

export default Contact;