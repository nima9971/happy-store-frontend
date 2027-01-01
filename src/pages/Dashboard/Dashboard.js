import { Outlet } from "react-router-dom";
import SideBar from "../../components/Bars/SideBar";
import './dashboard.css'
import Users from "./Users";
import { useContext } from "react";
import { WindowSize } from "../context/WindowSize";

export default function Dashboard() {


    let windoSize = useContext(WindowSize)

    let isMobile = windoSize.size < 768

    return(
        <div className={`dashboard ${isMobile ? "mobile" : ""}`}>
            <div className="dashboard-left">
                <SideBar isMobile={isMobile}/>
            </div>
            <div className="dashboard-right">
                <Outlet />
            </div>
        </div>
    )
}