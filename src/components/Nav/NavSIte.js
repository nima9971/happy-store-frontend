import { useCallback, useContext, useEffect, useRef, useState } from "react";
import { Axios } from "../../API/Axios";
import { CAT } from "../../API/Api";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLanguage, faChevronDown, faArrowRight, faTrash } from "@fortawesome/free-solid-svg-icons";
import { faOpencart } from "@fortawesome/free-brands-svg-icons";
import "./Navbar.css";
import { CartContext } from "../../pages/context/CartContext";

export default function NavBar() {
  const [categories, setCategories] = useState([]);
  const [activeMenu, setActiveMenu] = useState(null);

  


    // Cart State
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [cartItems, setCartItems] = useState([]);
    const cartRef = useRef(null);

  let { addItem } = useContext(CartContext)


   useEffect(() => {
    const storedCart = localStorage.getItem("Cart");
    if (storedCart) {
      try {
        setCartItems(JSON.parse(storedCart));
      } catch (error) {
        console.error("Failed to parse cart from local storage", error);
      }
    } else {
      setCartItems([]);
    }
  }, [addItem]);


  // Click Outside to close Cart
  useEffect(() => {
    function handleClickOutside(event) {
      if (cartRef.current && !cartRef.current.contains(event.target)) {
        setIsCartOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    Axios.get(`${CAT}`)
      .then((res) => setCategories(res.data))
      .catch((err) => console.log(err));
  }, []);

  // Helper function to render a category item
  const renderCategoryItem = (cat, index) => (
    <Link to={`/categories/${cat.id}`} key={index} className="dropdown-item">
      <img src={cat.image} alt={cat.title} className="dropdown-img" />
      <div className="dropdown-text">
        <h4>{cat.title.length > 15 ? cat.title.slice(1,15)+"..." : cat.title}</h4>
        <p>{cat.desc || "Explore collection"}</p>
      </div>
    </Link>
  );

  async function DeleteCart(index) {
    setCartItems((prev) => prev.filter((__, key) => key !== index))
    let cartItems = JSON.parse(localStorage.getItem("Cart"))
    let cartAfterDelete = cartItems.filter((__, key) => key !== index)
    localStorage.setItem("Cart", JSON.stringify(cartAfterDelete))
  }

  let CartShows = cartItems.length === 0 ? (
                      <div className="empty-cart">
                        <FontAwesomeIcon icon={faOpencart} />
                        <p>Your cart is empty.</p>
                      </div>
                    ) : (
                      cartItems.map((item, index) => (
                        <div className="cart-item" key={index}>
                          {/* Safely handle the image array */}
                          <img src={item.images?.[0]?.image || "https://via.placeholder.com/60"} alt={item.title} />
                          <div className="cart-item-info">
                            <h4>{item.title}</h4>
                            <p>${item.price}</p>
                          </div>
                          <div className="count-delete">
                            <span>{item.count}</span>
                            <button className="remove-btn" onClick={() => DeleteCart(index)}>
                            <FontAwesomeIcon icon={faTrash} />
                          </button>
                          </div>
                        </div>
                      ))
                    )

  // Split the categories into two arrays
  const leftColumnCategories = categories.slice(0, 4);
  const rightColumnCategories = categories.slice(4, 7);

  return (
    <div className="nav-bar">
      <div className="nav-container">
        
        {/* LEFT SIDE */}
        <div className="nav-left">
          <Link to="/" className="logo">
            <img src="/assets/logo.png" alt="Happy Shop" />
          </Link>
          
          <ul className="nav-links">
            <li 
              className={`nav-item ${activeMenu === "shop" ? "active" : ""}`}
              onMouseEnter={() => setActiveMenu("shop")}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <span>Shop Categories</span>
              <FontAwesomeIcon icon={faChevronDown} className="chevron" />

              {/* MEGA MENU DROPDOWN - 2 Columns */}
              <div className="dropdown-menu">
                <div className="dropdown-inner">
                  
                  {/* Left Column */}
                  <div className="dropdown-column">
                    {leftColumnCategories.map((cat, i) => renderCategoryItem(cat, i))}
                  </div>

                  {/* Right Column */}
                  <div className="dropdown-column">
                    {rightColumnCategories.map((cat, i) => renderCategoryItem(cat, i + 4))}
                    
                    {/* Show More Button */}
                    {categories.length > 7 && (
                      <Link to="/categories" className="show-more-btn">
                        <span>Show All Categories</span>
                        <FontAwesomeIcon icon={faArrowRight} />
                      </Link>
                    )}
                  </div>

                </div>
              </div>
            </li>
          </ul>
        </div>

        {/* RIGHT SIDE */}
        <div className="nav-right">
  <ul className="nav-actions">
    <li className="nav-icon-wrapper" data-tooltip="Language">
      <FontAwesomeIcon icon={faLanguage} className="nav-icon" />
    </li>
                    
    {/* CART ICON & POPOVER */}
           <li 
              className="nav-icon-wrapper cart-icon-wrapper" 
              data-tooltip="Cart"
              onClick={() => setIsCartOpen(!isCartOpen)}
              ref={cartRef} 
            >
              <FontAwesomeIcon icon={faOpencart} className="nav-icon" />
              
              {/* Cart Badge */}
              {cartItems.length > 0 && (
                <span className="cart-badge">{cartItems.length}</span>
              )}

              {/* THE CART POPOVER */}
              {isCartOpen && (
                <div className="cart-popover" onClick={(e) => e.stopPropagation()}>
                  
                  <div className="cart-header">
                    <h3>Your Cart</h3>
                    <span>{cartItems.length} Items</span>
                  </div>

                  <div className="cart-items-scroll">
                    {CartShows}
                  </div>

                  {cartItems.length > 0 && (
                    <div className="cart-footer">
                      {/* <div className="cart-total">
                        <span>Total:</span>
                         <span>${cartTotal.toFixed(2)}</span> 
                      </div> */}
                      <Link to="/checkout" className="checkout-btn">
                        Checkout
                      </Link>
                    </div>
                  )}
                </div>
              )}
            </li>


    <li className="login-btn">Login</li>
    <li className="signup-btn">SignUp</li>
  </ul>
</div>

      </div>
    </div>
  );
}