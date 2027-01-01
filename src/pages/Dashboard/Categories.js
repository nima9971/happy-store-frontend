import Cookies from "universal-cookie"
import { BaseUrl, CAT, DELETCAT } from "../../API/Api"
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Axios } from "../../API/Axios";
import ShowTable from "../../components/Table/Table";
import PaginatedItems from "./Pagination/pagination";

export default function Categories() {

let [category, setCategory] = useState([])
    let [limit, setLimit] = useState(8)
    let [page, setPage] = useState(1)
    let [totalPageNumb, setTotalPgaeNumb] = useState(1)

    let [loading, setLoading] = useState(false)
    let [searchBased, setSearchBased ]= useState("title")




  useEffect(() => {
    setLoading(true)
    Axios.get(`${BaseUrl}${CAT}?limit=${limit}&page=${page}`)
    .then(data => {
        setTotalPgaeNumb(data.data.last_page)
        // setTotalPgaeNumb(data.data.total) this is for the number of cat/product... total number
        setCategory(data.data.data)
    })
    .catch(err => {
        console.log(err);
    }).finally(() => {
        setLoading(false)
    });
}, [limit, page]);




async function handleDelete(id) {

    await Axios.delete(`${DELETCAT}${id}`)
    .then(() => setCategory((prev) => prev.filter(item => item.id !== id)))

}
    

    let header = [
        // {
        //     key: "id",
        //     name: "ID"
        // },
        {
            key: "title",
            name: "Title"
        },
        {
            key: "image",
            name: "Image"
        },
    ]




    return(
        <>
            <ShowTable  limit= {limit} page= {page} totalPages= {totalPageNumb} setPage={setPage} searchBased= {searchBased} searchAPI={"category"} header={header} tableData={category} delete={handleDelete} loading = {loading}/>
        </>
    )
}