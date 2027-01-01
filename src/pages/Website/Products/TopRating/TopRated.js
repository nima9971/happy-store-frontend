import { useEffect, useState } from "react"
import { Axios } from "../../../../API/Axios"
import { TOPRATED } from "../../../../API/Api"
import { Link } from "react-router-dom"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faArrowRight, faStar } from "@fortawesome/free-solid-svg-icons"

import "./TopRated.css"

export default function TopRated() {

    let [topRated, setTopRated] = useState([])

    useEffect(() => {
            try {
                Axios.get(`${TOPRATED}`)
                .then((data) => setTopRated(data.data))
            }catch(err) {
                console.log(err)
            }
        }, [])

        const displayedProducts = topRated.slice(0, 5);
  if (displayedProducts.length === 0) return null;

  const heroProduct = displayedProducts[0];
  const gridProducts = displayedProducts.slice(1, 5);

  const getImage = (pro) => pro.images?.[0]?.image;

  // Check if we only have 1 product total
  const isSingleProduct = displayedProducts.length === 1;

  return (
    <div className="top-rated-section">
      
      <div className="top-rated-header">
        <h2>Top Rated Products</h2>
        {/* Show More is always visible if there is at least 1 product */}
        <Link to="/top-rated" className="show-more-btn">
          Show More <FontAwesomeIcon icon={faArrowRight} />
        </Link>
      </div>

      {/* Add dynamic class based on product count */}
      <div className={`bento-layout ${isSingleProduct ? "single-layout" : ""}`}>
        
        {/* LEFT: The #1 Hero Product */}
        <Link to={`/product/${heroProduct.id}`} className="bento-card hero-card">
          <img src={getImage(heroProduct)} alt={heroProduct.title} className="bento-img" />
          <div className="bento-gradient"></div>
          
          <div className="bento-content">
            <div className="rating-badge">
              <FontAwesomeIcon icon={faStar} /> #1 Top Rated
            </div>
            <h3 className="hero-title">{heroProduct.title}</h3>
            <p className="bento-price">${heroProduct.price}</p>
          </div>
        </Link>

        {/* RIGHT: Flexible List of remaining products */}
        {!isSingleProduct && (
          <div className="mini-list">
            {gridProducts.map((pro) => (
              <Link to={`/product/${pro.id}`} key={pro.id} className="bento-card mini-card">
                <img src={getImage(pro)} alt={pro.title} className="bento-img" />
                <div className="bento-gradient"></div>
                
                <div className="bento-content">
                  <h4 className="mini-title">{pro.title}</h4>
                  <div className="mini-meta">
                    <span className="rating-text">
                      <FontAwesomeIcon icon={faStar} /> 4.8
                    </span>
                    <span className="bento-price">${pro.price}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}