import { useEffect, useState } from "react"
import { DELETEUSER, USER, USERS } from "../../API/Api"
import Cookies from "universal-cookie"
import { useNavigate } from "react-router-dom"
import  "./users.css"
import { Axios } from "../../API/Axios"
import ShowTable from "../../components/Table/Table"

export default function Users() {

    let cookie = new Cookies()
    let token = cookie.cookies.token

    let nav = useNavigate()

    let [Data , setData] = useState([])
    let [userDele, setDelte] = useState(false)
    let [currentuser, setCurrentUser] = useState("")

    let [limit, setLimit] = useState(8)
    let [page, setPage] = useState(1)
    let [totalPageNumb, setTotalPgaeNumb] = useState(1)

    let [loading, setLoading] = useState(false)

    let [searchBased, setSearchBased ]= useState("name")



    useEffect(() => {
        setLoading(true)
        Axios.get(`${USER}`)
        .then(data => {
            setCurrentUser(data.data)
        })
        .catch(err => {
        console.log(err);
        }).finally(() => {
            setLoading(false)
        });
    }, [limit, page]);


  useEffect(() => {
    Axios.get(`${USERS}?limit=${limit}&page=${page}`)
    .then(data => {
        setTotalPgaeNumb(data.data.last_page)
        // setPage(data.data.current_page)
        setData(data.data.data)
    })
    .catch(err => {
        console.log(err);
    });
}, []);



      async function handleDelete(id) {
            let res = await Axios.delete(`${DELETEUSER}/${id}`)
            .then(() => setData((prev) => prev.filter(item => item.id !== id)))
        }



    let header = [
        {
            key: "name",
            name: "name"
        },
        {
            key: "email",
            name: "Email"
        },
        {
            key: "role",
            name: "Role"
        }
    ]


    return (
       <ShowTable limit= {limit} page= {page} setPage={setPage} totalPages = {totalPageNumb} searchBased= {searchBased} searchAPI={"user"} header={header} tableData={Data} delete={handleDelete} currentUser={currentuser} loading = {loading}/>
    )
}