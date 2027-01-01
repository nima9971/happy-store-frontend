import { Outlet } from "react-router-dom";
import NavBar from "../../components/Nav/NavSIte";
import HomePage from "./Home/HomePage";
import Footer from "../../components/Footer/Footer";

export default function Website() {

    return(
        <>
        <NavBar />
        <Outlet />
        <Footer />
        </>
    )
}