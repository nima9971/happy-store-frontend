import { faProductHunt } from "@fortawesome/free-brands-svg-icons";
import { faArrowRightToBracket, faGear, faPen, faUserPlus, faUsers } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import "./sidebar.css"
import { Link, NavLink, useNavigate } from "react-router-dom";
import axios from "axios";
import { BaseUrl, LOGOUT, USER } from "../../API/Api";
import Cookies from "universal-cookie";
import { Links } from "./Links";
import { Axios } from "../../API/Axios";
import { useEffect, useState } from "react";

export default function SideBar() {

    let cookie = new Cookies()
    let token = cookie.cookies.token

    let nav = useNavigate()

    let [userRole, setUserRole] = useState(null)

    async function handleLogout() {
    try {
        let res = await axios.get(`${BaseUrl}${LOGOUT}`, {
        headers: {
            Authorization: "Bearer " + token
        }
    })
    
    cookie.remove("token", { path: '/' });

    }catch(err) {
        console.log(err)
    }
}

useEffect(() => {
    Axios.get(`${BaseUrl}${USER}`)
    .then(data => setUserRole(data.data.role))
    .catch(err => console.log(err))  
}, [])



    const BarLinks = Links.map((link, key ) => (
            link.Role.includes(userRole) && 
                <li className="menu-item" key={key}>
                            <NavLink
                                to={link.Path}
                                className={({ isActive }) =>
                                `menu-link ${isActive ? "active" : ""}`
                                }
                            >
                                <FontAwesomeIcon icon={link.Icon} />

                                <span className="menu-text">
                                    {link.Content}
                                </span>
                            </NavLink>
                </li>
    ))   


    return (
         <div className="side-bar">
            <div className="side-bar-parent">

                <ul className="menu">

                    {BarLinks}

                     {/* Logout */}
                    <li className="menu-item">
                        <NavLink
                            to="/login"
                            onClick={handleLogout}
                            className="menu-link"
                        >
                            <FontAwesomeIcon icon={faArrowRightToBracket} />

                            <span className="menu-text">
                                Logout
                            </span>
                        </NavLink>
                    </li>

                </ul>

            </div>
        </div>
    )
}