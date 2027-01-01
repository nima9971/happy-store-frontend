import { useEffect, useState } from "react";
import ShowTable from "../../components/Table/Table";
import { Axios } from "../../API/Axios";
import { PRO, PROS } from "../../API/Api";

export default function Products() {

    let [Data, setData] = useState([])
    let [limit, setLimit] = useState(8)
    let [page, setPage] = useState(1)
    let [totalPageNumb, setTotalPgaeNumb] = useState(1)   

    let [loading, setLoading] = useState(false)

    let [searchBased, setSearchBased ]= useState("title")


    useEffect(() => {
        setLoading(true)
        Axios.get(`${PROS}?limit=${limit}&page=${page}`)
        .then((data) => {
            setTotalPgaeNumb(data.data.last_page)
            setData(data.data.data)

        }).finally(() => setLoading(false))
    },[limit, page])


    function handleDelete(id) {
         Axios.delete(`${PRO}/${id}`)
        setData((prev) => prev.filter( item => item.id !== id))
    }

    let header = [
        {
            key: "title",
            name: "title"
        },
        {
            key: "description",
            name: "description"
        },
        {
            key: "price",
            name: "price"
        },
        {
            key: "discount",
            name: "discount"
        },
        {
            key: "About",
            name: "About"
        }
    ]

    return(
        <ShowTable  limit= {limit} page= {page} setPage={setPage} totalPages ={totalPageNumb} searchBased= {searchBased} searchAPI={"product"} header={header} tableData={Data} delete={handleDelete} loading = {loading}/>
    )
}