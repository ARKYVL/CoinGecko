import { useEffect, useState } from "react"

export type Theme="light"|"dark"

export function themeSetter(theme:Theme):Theme{
    if (theme==="dark") return "light"
    return "dark"

}

export const ThemeToggle = () => {
    const [theme,setTheme] = useState<Theme>(()=>{
        const lStheme=localStorage.getItem("theme")
        let res:Theme="light"
        if(lStheme==="dark") res="dark"
        else if(lStheme==="light") res= "light"
        else res=(window.matchMedia("(prefers-color-scheme: dark)").matches)?"dark":"light";
        return res;
    }
  )
  useEffect(()=>{
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme",theme)
  },[theme])
  return(
    <button type="button" aria-label={theme==="dark"?"switch to light":"switch to dark"} onClick={()=>setTheme(prev=>themeSetter(prev))}>toggle Theme</button>
  )
}
