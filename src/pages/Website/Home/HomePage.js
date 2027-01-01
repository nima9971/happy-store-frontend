// import { faUser } from "@fortawesome/free-regular-svg-icons";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import LandingPage from "../Landing/Landing";
import Latest from "../Products/LatestProducts/LatestProducts";
import LatestSalesProducts from "../Products/LatestSalesProducts/LatestSalesProducts";
import TopRated from "../Products/TopRating/TopRated";
import "./HomePage.css"

export default function HomePage() {
    return (
        <>
            <LandingPage />
            

            {/* <div className="latest"> */}
                <div className="latest-section-wrapper">
                <h2 className="latest-header">Latest Sales Products</h2>
                <LatestSalesProducts />
            </div>
            {/* </div> */}

        <div className="divider">
            <img src="/assets/divider 2.jpg" alt="Divider Image"/>
        </div>

        <div className="latest-section-wrapper">
                {/* <h2 className="latest-header">Top Rated Products</h2> */}
                <TopRated />
            </div>

        <div className="divider">
                <img src="/assets/divider 3.jpg" alt="Divider Image"/>
                <div className="divider-text">
                    <button>Check Our Products</button>
                </div>
        </div>

        <div className="latest-section-wrapper">
                <h2 className="latest-header">Latest Products</h2>
                <Latest />
            </div>
        </>
    )
}