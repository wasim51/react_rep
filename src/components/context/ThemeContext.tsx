import { createContext } from "react";
import { theme } from "./Theme";

type themeContextProps={
    children:React.ReactNode
}

export const ThemeContext= createContext(theme);

export const ThemeConstProvider=({children}:themeContextProps)=>{
    return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>

}