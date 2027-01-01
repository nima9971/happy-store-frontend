import { useEffect, useState } from "react"
import { Axios } from "../../../../API/Axios"
import { LATESTPRODUCTS } from "../../../../API/Api"
import Cards from "../../../../components/Cards/Cards"
import '../LatestSalesProducts/LatestSalesProducts.css'

export default function Latest() {

    let [latestProducts, setLatestProducts] = useState([])

    useEffect(() => {
        try{
            Axios.get(`${LATESTPRODUCTS}`)
            .then((data) => setLatestProducts(data.data))
        }catch(err) {
            console.log(err)
        }
    },[])


    let mappedData = latestProducts.length > 5 ? mappedData = latestProducts.slice(1,5) : latestProducts

    return(
        <div className="latest-products-section">
            
            <div className="products-grid">
               {<Cards Data= {mappedData} page="LatestProducts" discount= {false} />}
            </div>
          </div>
    )
}