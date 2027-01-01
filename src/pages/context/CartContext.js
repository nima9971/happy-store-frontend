import { createContext, useState } from "react";


export const CartContext = createContext(true)


export default function CartContextFun({ children }) {

    let [addItem, setAddItem] = useState(true)
    return (
        <CartContext.Provider value={{addItem, setAddItem}}>{ children }</CartContext.Provider>
    )

}