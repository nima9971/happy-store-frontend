import { use, useContext, useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { Axios } from "../../../../API/Axios"
import { CART, CARTCHECK, GETPRODUCT } from "../../../../API/Api"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faCartPlus, faMinus, faPlus, faShieldHalved, faStar, faTruckFast } from "@fortawesome/free-solid-svg-icons"

import "./ProductDetails.css"
import { CartContext } from "../../../context/CartContext"

export default function ProductDetail() {

    let { id } = useParams()

    let [product, setProductDetails] = useState([])
    let [cartItems, setCartItems] = useState({})
    const [quantity, setQuantity] = useState(1);


    let { setAddItem } = useContext(CartContext)



    useEffect(() => {
        try {
            Axios.get(`${GETPRODUCT}${id}`)
            .then((data) => setProductDetails(data.data))
        }catch(err) {
            console.log(err)
        }
    }, [])


async function checkStock() {
    try {
        let cartItems = JSON.parse(localStorage.getItem("Cart")) || [];

        const currentProduct = product[0];

        let cartItem = cartItems.find(
            (item) => item.id === currentProduct.id
        );

        let cartItemCount = cartItem ? Number(cartItem.count) : 0;

        await Axios.post(`${CARTCHECK}`, {
            product_id: currentProduct.id,
            count: Number(quantity) + cartItemCount
        });

        return true;

    } catch (err) {
        console.log(err.response?.data || err);
        return false;
    }
}


async function handleCart() {
    let check = await checkStock();

    if (!check) return;

    let checkLocal = JSON.parse(localStorage.getItem("Cart")) || [];

    const currentProduct = product[0];

    const productExist = checkLocal.some(
        (item) => item.id === currentProduct.id
    );

    if (productExist) {
        checkLocal = checkLocal.map((item) =>
            item.id === currentProduct.id
                ? {
                    ...item,
                    count: Number(item.count) + Number(quantity)
                }
                : item
        );
    } else {
        checkLocal.push({
            ...currentProduct,
            count: Number(quantity)
        });
    }

    localStorage.setItem("Cart", JSON.stringify(checkLocal));

    setAddItem(prev => !prev);
}


    let showProduct = product.length > 0 && product.map((p, index) => {
        let isDiscount = Number(p.discount) > 0;
        let discountAmount = isDiscount ? (Number(p.discount) * Number(p.price)) / 100 : 0;
        let finalPrice = (Number(p.price) - discountAmount).toFixed(2);

        let imageUrl = p.images?.[0]?.image;

        return (
            <div className="pd-card" key={index}>

                <div className="pd-image-wrap">
                    {isDiscount && <span className="pd-badge">-{p.discount}%</span>}
                    <img className="pd-image" src={imageUrl} alt={p.title} />
                </div>

                <div className="pd-info">
                    <h1 className="pd-title">{p.title}</h1>

                    <div className="pd-rating">
                        <FontAwesomeIcon icon={faStar} />
                        <span>{p.rating}</span>
                    </div>

                    <p className="pd-desc">{p.description}</p>

                    <div className="pd-price-row">
                        <span className={`pd-price ${isDiscount ? "sale" : ""}`}>${finalPrice}</span>
                        {isDiscount && (
                            <>
                                <span className="pd-price-old">${Number(p.price).toFixed(2)}</span>
                                <span className="pd-save">Save ${discountAmount.toFixed(2)}</span>
                            </>
                        )}
                    </div>

                    {p.About && <div className="pd-about">{p.About}</div>}

                    {p.stock && <div className="pd-about stock">{p.stock} only left</div>}

                   <div className="pd-actions">
    <div className="pd-qty">
        <button type="button" className="pd-qty-btn" onClick={() => setQuantity((q) => Math.max(1, q - 1))}>
            <FontAwesomeIcon icon={faMinus} />
        </button>
        <span className="pd-qty-count">{quantity}</span>
        <button type="button" className="pd-qty-btn" onClick={() => setQuantity((q) => q + 1)}>
            <FontAwesomeIcon icon={faPlus} />
        </button>
    </div>

    <button onClick={handleCart} type="button" className="pd-add-btn">
        <span>Add to Cart</span>
        <span className="pd-btn-circle">
            <FontAwesomeIcon icon={faCartPlus} />
        </span>
    </button>
</div>

                    <div className="pd-perks">
                        <div className="pd-perk">
                            <FontAwesomeIcon icon={faTruckFast} />
                            <div>
                                <strong>Fast Delivery</strong>
                                <span>Free over $100</span>
                            </div>
                        </div>
                        <div className="pd-perk">
                            <FontAwesomeIcon icon={faShieldHalved} />
                            <div>
                                <strong>Secure Payment</strong>
                                <span>100% protected</span>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        )
    })

    return (
        <div className="main">
            {showProduct}
        </div>
    )
}