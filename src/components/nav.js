import { Link } from "react-router-dom";
import logo from "../assets/images/index/floom.png";
import logocartsad from "../assets/images/index/cart-icon.png";
import useHeaderScroll from "../utils/nav_utils";
import useSidebar from "../utils/customcart";

const Navbar = () => {
  const isHidden = useHeaderScroll();
  const { isSidebarOpen, showSidebarCart, hideSidebarCart } = useSidebar();

  return (
    <div className={`header-off ${isHidden ? "hidden" : ""}`}>
      {isSidebarOpen && <div className="overlay" onClick={hideSidebarCart}></div>}
      <div className="announcement_header">
        <p>Welcome To Floom</p>
      </div>
      <header>
        <div className="header_nav_row">
          <div className="navigation">
            <ul className="fix">
              <li><Link to="/shop">Shop</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/subscription">Subscription</Link></li>
            </ul>
          </div>
          <div className="logo">
            
            <Link to="/"> <img src={logo} alt="Logo" /></Link>
          </div>
          <div className="login">
            <Link to="/login"><i className="fa-solid fa-user fa-lg"></i></Link>
            <span><i onClick={showSidebarCart} className="fa-solid fa-bag-shopping cartbutton fa-lg"></i></span>
          </div>
          <div className={`custom-sidebar-cart ${isSidebarOpen ? "active" : ""}`}>
            <i onClick={hideSidebarCart} className="fa-solid fa-xmark"></i>
            <div className="sidebar-content-cart">
              <div className="cart-empty-image">
                <img src={logocartsad} alt="" />
              </div>
            </div>
            <div className="cart-word"> 
              <p><strong>Oh no! Your cart is empty</strong></p>
              <Link to="/shop" className="cart-shop">Go To Shopping</Link>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
};

export default Navbar;
