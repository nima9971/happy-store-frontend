import { useState } from "react"
import './adduser.css'
import { Axios } from "../../API/Axios"
import { ADDUSER, BaseUrl } from "../../API/Api"
import { useNavigate } from "react-router-dom"

export default function AddUser() {

    let [Data, setData] = useState({
        name: "",
        email: "",
        password: "",
        role: ""
    })

    let nav = useNavigate()

    async function handleSubmit(e) {
        e.preventDefault()

        let res = await Axios.post(`${BaseUrl}${ADDUSER}`, Data)
        .then(() => nav("/dashboard/users"))
        .catch((err) => console.log(err))

    }

    function handleChange(e) {
        setData({...Data, [e.target.name]: e.target.value})
    }

    return(
   <div className="add-user">
    <div className="add-user-card">
        <div className="add-user-header">
            <h2 className="add-user-title">Add User</h2>
            <span className="add-user-subtitle">
                Fill the following information to create new user.
            </span>
        </div>

        <form className="add-user-form" 
        onSubmit={(e) => handleSubmit(e)}
        >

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

            <div className="form-group">
                <label htmlFor="password" className="form-label">Password</label>
                <input
                    id="password"
                    type="password"
                    name="password"
                    className="form-input"
                    value={Data.password || ""}
                    onChange={(e) => handleChange(e)}
                    placeholder="Enter user's Password"
                />
            </div>

            <div className="form-group">
                <label htmlFor="role" className="form-label">Role</label>
                <select 
                    id="role" 
                    name="role" 
                    className="form-input"
                    value={Data.role || ""} 
                    onChange={(e) => handleChange(e)}
                >
                    <option value="" disabled>Select option</option>
                    <option value="1995">Admin</option>
                    <option value="2001">User</option>
                    <option value="1996">Writer</option>
                    <option value="1999">Product Manager</option>
                </select>
            </div>

            <button type="submit" className="form-button">
                Add User
            </button>
        </form>
    </div>
</div>
    )
}