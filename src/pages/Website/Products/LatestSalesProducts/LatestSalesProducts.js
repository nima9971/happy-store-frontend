import { useContext, useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import { Axios } from "../../../../API/Axios"
import { LATESTSALESPRODUCTS } from "../../../../API/Api"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faArrowRight, faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons"

import "./LatestSalesProducts.css"
import Cards from "../../../../components/Cards/Cards"
import { WindowSize } from "../../../context/WindowSize"

export default function LatestSalesProducts() {

    let { size } = useContext(WindowSize)

    let [LatestProducts, setLatestProducts] = useState([])
    let mappedData = []

    const sliderRef = useRef(null)

    useEffect(() => {
        try {
            Axios.get(`${LATESTSALESPRODUCTS}`)
            .then((data) => setLatestProducts(data.data))
        }catch(err) {
            console.log(err)
        }
    }, [])

    // Removed slice(1,5) — it capped at 4 items, so nothing to scroll through.
    // The slider now shows 5 in view and you scroll through the rest.
    mappedData = LatestProducts;

    const hasMore = LatestProducts.length > 4;

    const isSmall = typeof size === "number"
        ? size <= 768
        : ["mobile", "sm", "small"].includes(String(size).toLowerCase());

    const scrollByCard = (direction) => {
        if (!sliderRef.current) return
        const card = sliderRef.current.querySelector(".premium-product-card")
        if (!card) return
        const gap = parseFloat(getComputedStyle(sliderRef.current).gap) || 30
        sliderRef.current.scrollBy({
            left: direction * (card.offsetWidth + gap),
            behavior: "smooth"
        })
    }

    return(
        <div className="latest-products-section">
            <div className="slider-wrapper">

                {!isSmall && hasMore && (
                    <>
                        <button
                            type="button"
                            className="slider-nav slider-nav-prev"
                            onClick={() => scrollByCard(-1)}
                            aria-label="Previous"
                        >
                            <FontAwesomeIcon icon={faChevronLeft} />
                        </button>
                        <button
                            type="button"
                            className="slider-nav slider-nav-next"
                            onClick={() => scrollByCard(1)}
                            aria-label="Next"
                        >
                            <FontAwesomeIcon icon={faChevronRight} />
                        </button>
                    </>
                )}

                <div className="products-slider" ref={sliderRef}>
                    {<Cards Data= {mappedData} page="LatestSalesProducts" discount= {true} />}

                    {hasMore && (
                        <Link to="/products" className="show-all-card">
                            <div className="show-all-inner">
                                <span className="show-all-label">View All</span>
                                <span className="show-all-title">See every deal</span>
                                <div className="show-all-arrow">
                                    <FontAwesomeIcon icon={faArrowRight} />
                                </div>
                            </div>
                        </Link>
                    )}
                </div>
            </div>
        </div>
    )
}