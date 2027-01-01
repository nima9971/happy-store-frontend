import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useState } from "react";
import './updateUser.css'
import { Axios } from "../../API/Axios";
import { GETUSERBYID, UPDATEUSER } from "../../API/Api";
import { useNavigate } from "react-router-dom";

export default function UpdateUser() {

    let id = window.location.pathname.split("/").slice(-1)

    let nav = useNavigate()

    let [Data , setData] = useState({
        name: "",
        email: ""
    })

    let [disabled , setDisabled] = useState(true)
    let [showForm , setShowForm] = useState(false)
    


    useEffect(() => {
        Axios.get(`${GETUSERBYID}/${id}`)
        .then((data) => 
            setData({name: data.data.name,
                     email: data.data.email
            })
        ).then(() => setShowForm(true))
        .catch(() => nav("/dashboard/no/founded/page"))
    }, [])



    function handleChange(e) {
        setData({...Data, [e.target.name]: e.target.value})
    }

    function handleSubmit(e) {

        e.preventDefault()

        let res = Axios.post(`${UPDATEUSER}/${id}`, Data)
        .then(() => window.location.pathname = '/dashboard/users')
        .catch(err => console.log(err))
    }


    return(
       showForm && (
        <div className="update-user">
    <div className="update-user-card">
        <div className="update-user-header">
            <h2 className="update-user-title">Update User</h2>
            <span className="update-user-subtitle">
                Edit the information below to update the user's account.
            </span>
        </div>

        <form className="update-user-form" 
        onSubmit={(e) => handleSubmit(e)}
        >
            <div className="form-group">
                <label htmlFor="email" className="form-label">Email</label>
                <input
                    id="email"
                    type="text"
                    name="email"
                    className="form-input"
                    value={Data.email}
                    onChange={(e) => handleChange(e)}
                    placeholder="Enter user's email"
                />
            </div>

            {/* If you have other fields like name, add them the same way */}
            <div className="form-group">
                <label htmlFor="name" className="form-label">Name</label>
                <input
                    id="name"
                    type="text"
                    name="name"
                    className="form-input"
                    value={Data.name || ""}
                    onChange={(e) => handleChange(e)}
                    placeholder="Enter user's name"
                />
            </div>

            <button type="submit" className="form-button">
                Update User
            </button>
        </form>
    </div>
</div>
       )
    )
}