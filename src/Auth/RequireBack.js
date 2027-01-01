import { Outlet } from "react-router-dom";
import Cookies from "universal-cookie"

export default function RequirBack() {

    let cookie = new Cookies()
    let token = cookie.cookies.token


    return  token ? window.history.back() : <Outlet />;
}