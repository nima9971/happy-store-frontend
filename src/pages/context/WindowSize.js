import { createContext, useEffect, useState } from "react";

export const WindowSize = createContext("")



export function WindowProvider( {children} ){

    useEffect(() => {
    function GetWindowSize() {
        setWindowSize(window.innerWidth)
    }

    window.addEventListener("resize", GetWindowSize)

    return () => {
         window.removeEventListener("resize", GetWindowSize);
    }

}, [])

    let [size, setWindowSize] = useState(() => window.innerWidth)
    return(
        <WindowSize.Provider value={{size, setWindowSize}}> {children} </WindowSize.Provider>
    )
}