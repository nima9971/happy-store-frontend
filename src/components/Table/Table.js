import { useEffect, useState } from "react";
import { Axios } from "../../API/Axios";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPenSquare, faPenToSquare, faTrash } from "@fortawesome/free-solid-svg-icons";
import { DELETEUSER } from "../../API/Api";
import PaginatedItems from "../../pages/Dashboard/Pagination/pagination";
import SkeletonTable from "../Loading/LoadingTables";
import SearchSkeletonRows from "../Loading/SearchSkeletonRows";

export default function ShowTable({ setPage, ...props }) {


    let [userDele, setDelte] = useState(false)
    let currentuser = props.currentUser || {
        id: ""
    }

    let [searchInput, setSearchInput] = useState("")
    let [searchedData, setSearchedData] = useState([])
    let [isSearching, setIsSearching] = useState(false)

    let mappedData = searchInput.length > 0 ? searchedData : props.tableData

    


    // let limitStart = (props.page - 1) * props.limit
    // let limitEnd = props.limit * props.page
    // let limitData = props.tableData.slice(limitStart, limitEnd)

    // let searchData = props.tableData.filter((item, index) => item[props.searchBased].toLowerCase().includes(searchInput))


    let ShowHeader = props.header.map((head, key) => {
            return <th key={key}>{head.name}</th>             
    })




    let ShowData = mappedData.map((item,key) => {
        return (<tr key={key}>
            <td>{item.id}</td>
            {props.header.map((head,key) => <td key={key}>{head.key  === "image" ? <img style={{width: "50px", height: "50px"}} src={item[head.key]} /> 
            : item[head.key] === "1995" ? "Admin" 
            : item[head.key] === "2001" ? "User" 
            : item[head.key] === "1999" ? "Product Manager" 
            : item[head.key] === "1996" ? "Writer" 
            : item[head.key] === currentuser.name ? `${item[head.key]} (You)`
            : item[head.key]}</td>)}
            <td>
                    <Link to={`${item.id}`}><button className="action-btn edit"><FontAwesomeIcon icon={faPenToSquare} /></button></Link>
                    {currentuser.id !== item.id && <button className="action-btn delete" onClick={() =>  props.delete(item.id)}><FontAwesomeIcon icon={faTrash} /></button>}
                </td>
        </tr>)
    })

    // const pageCount = Math.max(1, Math.ceil(props.tableData.length / props.limit));

    useEffect(() => {
      let timer = setTimeout(() => {
        setIsSearching(false)
        searchInput.length > 0 && handleSearch()
      }, 500)

      return () => clearTimeout(timer);
    }, [searchInput])

    async function handleSearch() {
            setIsSearching(true)

      try {
        let result = await  Axios.post(`/${props.searchAPI}/search`, {
        title: searchInput
      })
      setSearchedData(result.data)
      }catch(err) {
        console.log(err)
      }
      finally{
        setIsSearching(false)
      }
    }

return (
  <div className="users">
    <div className="users">
      <label className="glass-search" style={{ marginBottom: "20px" }}>
        <span className="search-text">Search</span>
        <input 
          type="text" 
          placeholder="Type here..." 
          value={searchInput} 
          onChange={(e) => {
            setSearchInput(e.target.value)
            setIsSearching(true)
          }} 
        />
      </label>

      {props.loading ? (
        <SkeletonTable header={props.header} rows={props.limit || 8} />
      ) : isSearching ? 
          <SearchSkeletonRows header={props.header} rows={4} /> 
        : (
        <div className="users-contaienr">
          <table className="users-table">
            <thead>
              <tr>
                <th>ID</th>
                {props.header.map((head, i) => <th key={i}>{head.name}</th>)}
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {/* 4. Swap between Search Skeleton and Real Data
              {isSearching ? (
                <SearchSkeletonRows header={props.header} rows={4} />
              ) : ShowData
              } */}
              {ShowData}
            </tbody>
          </table>
        </div>
      )}
    </div>

    <PaginatedItems
      page={props.page}
      pageCount={props.totalPages}
      onPageChange={setPage}
    />
  </div>
);
}