import { createContext , useEffect, useState } from "react";

export const MemeContext = createContext();

const MemeContextProvider = ({children}) => {
    const [memeVault,setMemeVault] = useState(() => {
        let saved = localStorage.getItem("memes_vault");
        return saved ? JSON.parse(saved) : []
    }
    )

    useEffect(() => {
        localStorage.setItem("memes_vault",JSON.stringify(memeVault))
    },[memeVault])
    return(
        <MemeContext.Provider value={{memeVault,setMemeVault}}>
            {children}
        </MemeContext.Provider>
    )
}

export default MemeContextProvider