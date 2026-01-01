import {create} from "zustand"

type DashState = {
    page : number ,
    role : string , 
    theme : "light" | "dark" ,
    setPage : (p:number)=>void ,
    setRole : (r:string)=>void,
    toggleTheme : ()=>void,
}

export const useDashStore = create<DashState>((set)=>({
    page : 1,
    role : "all",
    theme : "light",
    setPage :(page)=>set({page}),
    setRole :(role)=>set({role}),
    toggleTheme : ()=>{
        set((s)=>({theme : s.theme === "light" ? "dark" : "light"}))
    }
}))