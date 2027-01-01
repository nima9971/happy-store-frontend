import { useEffect, useState } from "react"
import { Axios } from "../../../API/Axios"
import { CAT } from "../../../API/Api"
// import { Link } from "react-router-dom"
import "./categories.css"
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
// import { faArrowRight } from "@fortawesome/free-solid-svg-icons"
import Cards from "../../../components/Cards/Cards"

export default function CategoriesHome() {

    let [categories, setCategories] = useState([])

    useEffect(() => {
        try {
            Axios.get(`${CAT}`)
            .then((data) => setCategories(data.data))
        }catch(err) {
            console.log(err)
        }
    }, [])

    

  return (
    <div className="categories-section">
      <div className="categories-header">
        <h2>Shop by Category</h2>
        <p>Curated collections for every lifestyle.</p>
      </div>
      
      <div className="premium-grid">
        {<Cards Data= {categories} page="categories"/>}
      </div>
    </div>
    )
}