import { faArrowRight, faCartPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router-dom";

export default function Cards(props) {

    let showData = props.page === "categories" ? ( props.Data.map((cat, index) => (
    <Link to={`/categories/${cat.id}`} key={index} className="premium-card">
      
      <div className="card-bg">
        <img src={cat.image} alt={cat.title} className="card-img" />
      </div>

      <div className="card-gradient"></div>


      <div className="card-content">
        <div className="card-top">
          <span className="product-badge">24 Products</span>
        </div>
        
        <div className="card-bottom">
          <h3 className="card-title">
            {cat.title.length > 20 ? cat.title.substring(0, 20) + "..." : cat.title}
          </h3>
          
          <div className="card-action">
            <span>Explore Collection</span>
            <div className="arrow-circle">
              <FontAwesomeIcon icon={faArrowRight} />
            </div>
          </div>
        </div>
      </div>
    </Link>
  )) ) : (
     props.Data.map((pro, index) => {
        let hasDiscount = props.discount && pro.discount > 0;
        
        let discountedPrice = hasDiscount 
          ? (pro.price - (pro.price * (pro.discount / 100))).toFixed(2) 
          : pro.price;
    
        return (
          <Link to={`/product/${pro.id}`} key={pro.id} className="premium-product-card">
            
            <div className="card-bg">
              <img src={pro.images[0].image} alt={pro.title} className="product-img" />
            </div>
    
            <div className="card-gradient"></div>
    
            <div className="card-top">
              {hasDiscount && (
                <span className="sale-badge">-{pro.discount}%</span>
              )}
            </div>
    
            <div className="card-bottom">
              <p className="product-category">{pro.category || `Item #${pro.id}`}</p>
              <h3 className="product-title">{pro.title}</h3>
              
              <div className="product-price-row">
                {hasDiscount ? (
                  <>
                    <span className="price-discounted">${discountedPrice}</span>
                    <span className="price-original">${pro.price}</span>
                  </>
                ) : (
                  <span className="price-regular">${pro.price}</span>
                )}
              </div>
    
              <div className="card-action">
                <span>Add to Cart</span>
                <div className="arrow-circle">
                  <FontAwesomeIcon icon={faCartPlus} />
                </div>
              </div>
            </div>
          </Link>
        );
      })
    
  );

   return(
        <>
            {showData}
        </>
    )

}

