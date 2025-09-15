import styles from "../../styles/footer.module.css"
import visa from "../../assets/visa.png";
import mastercard from "../../assets/mastercard.png";
import amex from "../../assets/amex.png";
import rupay from "../../assets/rupay.png";

function Footer() {
  return (
 
   <footer>
  <div className={styles.wrapper}>
    <div className={styles.column}>
      <h4>ABOUT</h4>
      <a href="#">Contact Us</a>
      <a href="#">About Us</a>
      <a href="#">Careers</a>
      <a href="#">Flipkart Stories</a>
      <a href="#">Press</a>
      <a href="#">Corporate Information</a>
    </div>
    <div  className={styles.column}>
      <h4>GROUP COMPANIES</h4>
      <a href="#">Myntra</a>
      <a href="#">Cleartrip</a>
      <a href="#">Shopsy</a>
    </div>
    <div className={styles.column}>
      <h4>HELP</h4>
      <a href="#">Payments</a>
      <a href="#">Shipping</a>
      <a href="#">Cancellation & Returns</a>
      <a href="#">FAQ</a>
    </div>
    <div className={styles.column}>
      <h4>CONSUMER POLICY</h4>
      <a href="#">Cancellation & Returns</a>
      <a href="#">Terms Of Use</a>
      <a href="#">Security</a>
      <a href="#">Privacy</a>
      <a href="#">Sitemap</a>
      <a href="#">Grievance Redressal</a>
      <a href="#">EPR Compliance</a>
    </div>

    <div className={styles.largecolumn}>
      <h4>Mail Us:</h4>
      <div className={styles.address}>
        Flipkart Internet Private Limited,<br/>
        Buildings Alyssa, Begonia &<br/>
        Clove Embassy Tech Village,<br/>
        Outer Ring Road, Devarabeesanahalli Village,<br/>
        Bengaluru, 560103,<br/>
        Karnataka, India
      </div>
      <h4>Social:</h4>
      <div className={styles.social}>
        <i class="fa-brands fa-facebook"></i>
        <i class="fa-brands fa-x-twitter"></i>
        <i class="fa-brands fa-youtube"></i>
        <i class="fa-brands fa-instagram"></i>
      </div>
    </div>

    <div className={styles.column}>
      <h4>Registered Office Address:</h4>
      <div className={styles.address}>
        Flipkart Internet Private Limited,<br/>
        Buildings Alyssa, Begonia &<br/>
        Clove Embassy Tech Village,<br/>
        Outer Ring Road, Devarabeesanahalli Village,<br/>
        Bengaluru, 560103,<br/>
        Karnataka, India<br/>
        CIN: U51109KA2012PTC066107<br/>
        <div className={styles.call}>Telephone:
          <span>044-45614700</span> / <span>044-67415800</span>
        </div>
      </div>
    </div>
  </div>

  <div className={styles.bottombar}>
    <div className={styles.links}>
      <a><i class="fa-solid fa-store"></i> <div class="text">Become a Seller</div></a>
      <a><i class="fa-solid fa-bullhorn"></i> <div class="text">Advertise</div></a>
      <a><i class="fa-solid fa-gift"></i> <div class="text">Gift Cards</div></a>
      <a><i class="fa-solid fa-circle-question"></i> <div class="text">Help Center</div></a>
    </div>

    <div className={styles.site}>© 2007-2025 Flipkart.com</div>

    <div className={styles.payments}>
      <img src={visa} alt="Visa"/>
      <img src={mastercard} alt="Mastercard"/>
      <img src={amex} alt="Amex"/>
      <img src={rupay} alt="RuPay"/>
    </div>
  </div>
</footer>
)
}

export default Footer;