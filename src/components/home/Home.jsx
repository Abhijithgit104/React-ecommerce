import logo from "../../assets/logo.svg";
import userIcon from "../../assets/user-interface.png";
import cartIcon from "../../assets/shopping-cart.png";
// import shopIcon from "../assets/shop.svg";
import dotsIcon from "../../assets/dots.png";
import Minutes from "../../assets/minutes.webp";
import HomeIcon from "../../assets/home.webp";
import Mobiles from "../../assets/mobile.webp";
import TV from "../../assets/applliances.webp";
import Toy from "../../assets/toys.webp";
import Grocery from "../../assets/grocery.webp";
import Flight from "../../assets/flight.webp";
import Electronics from "../../assets/electronics.webp"
import Fashion from "../../assets/fashion.webp"
import Carousal1 from "../../assets/flight-deals.webp";
import Carousal2 from "../../assets/carousal2.webp";
import Carousal3 from "../../assets/carousal3.webp"
import styles from "../../styles/home.module.css"
import { Carousel } from 'react-bootstrap';
import { NavLink } from "react-router-dom";
import Offer from "../offers/Offers";
import Footer from "../footer/Footer";

function Home() {
    return (
      <div className={styles.content}>
     <div className={styles.nav}>
        {/* Logo (no NavLink here, it stays as image) */}
        <img src={logo} alt="Logo" className={styles.logo} />

        {/* Search box (not linked, only UI) */}
        <div className={styles.searchBox}>
          <i className={`material-icons ${styles.materialIcons}`}>search</i>
          <input
            type="text"
            placeholder="Search for Products, Brands and More"
          />
        </div>
          <NavLink to="/login" className={styles.login}>
          <img src={userIcon} alt="Login" />
          <span>
            <select>
              <option value="">Login</option>
            </select>
          </span>
        </NavLink>
           <NavLink to="/cart"className={styles.cart} >
          <img src={cartIcon} alt="Cart" />
          <span>Cart</span>
        </NavLink>

        {/* Nav items using NavLink */}
        <NavLink to="/products">Products</NavLink>
        <NavLink to="/contact" >Contact Us</NavLink>
        <NavLink to="/about" >About Us</NavLink>

        {/* Cart */}
     

        {/* Login */}
      
      </div>
          <div class={styles.category}>
         <div class={styles.item}>
            <img src={Minutes} alt=""/>
            <p>Minutes</p>
         </div>
         <div class="item">
            <img src={Mobiles} alt=""/>
            <p>Mobiles and Tablets</p>
         </div>
           <div class="item">
            <img src={Fashion} alt=""/>
            <p>Fashion</p>
         </div>
           <div class="item">
            <img src={Electronics} alt=""/>
            <p>Electronics</p>
         </div>
           <div class="item">
            <img src={HomeIcon} alt=""/>
            <p>Home & Furniture</p>
         </div>
         <div class="item">
            <img src={TV} alt=""/>
            <p>TV & Appliances</p>
         </div>
            <div class="item">
            <img src={Flight} alt=""/>
            <p>Flight Bookings</p>
         </div>
         <div class="item">
            <img src={Toy} alt=""/>
            <p>Beauty & Toys</p>
         </div>
         <div class="item">
            <img src={Grocery} alt=""/>
            <p>Grocery</p>
         </div>
      </div>
  <div id="myCarousel" className="carousel slide" data-bs-ride="carousel">
      
      {/* Indicators */}
      <div className="carousel-indicators">
        <button type="button" data-bs-target="#myCarousel" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
        <button type="button" data-bs-target="#myCarousel" data-bs-slide-to="1" aria-label="Slide 2"></button>
        <button type="button" data-bs-target="#myCarousel" data-bs-slide-to="2" aria-label="Slide 3"></button>
      </div>

      {/* Carousel Items */}
      <div className="carousel-inner">
        <div className="carousel-item active">
          <img src={Carousal1} className="d-block w-100" alt="Slide 1" />
        </div>
        <div className="carousel-item">
          <img src={Carousal2} className="d-block w-100" alt="Slide 2" />
        </div>
        <div className="carousel-item">
          <img src={Carousal3} className="d-block w-100" alt="Slide 3" />
        </div>
      </div>

      {/* Controls */}
      <button className="carousel-control-prev" type="button" data-bs-target="#myCarousel" data-bs-slide="prev">
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
      </button>
      <button className="carousel-control-next" type="button" data-bs-target="#myCarousel" data-bs-slide="next">
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Next</span>
      </button>
    </div>
    <Offer/>
    <Footer/>
    </div>
  );
}
export default Home;