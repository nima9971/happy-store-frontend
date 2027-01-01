import axios from "axios";
import { BaseUrl } from "./Api";
import Cookies from "universal-cookie";


let cookie = new Cookies()
let token = cookie.cookies.token


export const Axios = axios.create({
    baseURL: BaseUrl,
    headers: {
        Authorization: "Bearer " + token
    }
})