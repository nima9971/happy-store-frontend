import axios from "axios";
import { useEffect, useState } from "react";
import { Navigate, Outlet, useNavigate } from "react-router-dom"
import Cookies from "universal-cookie"
import { BaseUrl, USER } from "../API/Api";
import { Axios } from "../API/Axios";
import Forbidden403 from "./403";

export default function RequireAuth({ AllowedRole }) {

    let cookie = new Cookies()
    let token = cookie.cookies.token

    let nav = useNavigate();

    let [user, setUser] = useState("")
    let [role, setRole] = useState("")



    useEffect(() => {
    axios.get(`${BaseUrl}${USER}`, {
        headers: {
            Authorization: "Bearer " + token
        }
    })
    .then((data) => {
        setUser(data.data)
        setRole(data.data.role)
    })
    .catch((err) => {
        console.log(err);
    });
}, []);




    return (
        token ? 
        (user !== "" 
        ? (AllowedRole.includes(role)
        ? (<Outlet />)
        : <Forbidden403 />) 
        : (<h3>LOADING...</h3>) )
        : <Navigate to="/login" replace />
    )
}