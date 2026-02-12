// import { useState,useContext,type ReactNode, createContext } from "react"

// interface User {
//     name : string,
//     isLogged : boolean
// }

// interface ContextProps {
//     user : User | null,
//     login : (name:string) => void,
//     logout : () => void,
// }

// interface Child {
//     children : ReactNode
// }


// const Context = createContext<ContextProps|null>(null)

// const ContextHook = ({children}:Child) => {

//     const [user,setUser] = useState<User|null>(null)

//     const login =(name:string) => setUser({name,isLogged:true})
//     const logout =()=> setUser(null);   

//   return (
//     <Context.Provider value={{user,login,logout}}>
//       {children}
//     </Context.Provider>
//   )
// }

// // eslint-disable-next-line react-refresh/only-export-components
// export const useAuth=()=>{
//     const context = useContext(Context)
//     if(!context){
//         throw new Error("UseAuth must be used within an AuthProvider")
//     }
//     return context;
// }

// export default ContextHook


import { useState,useContext,type ReactNode, createContext } from "react"

interface User {
    name : string,
    isLogged : boolean
}

interface ContextProps {
    user : User | null,
    login : (name:string) => void,
    logout : () => void,
}

interface Child {
    children : ReactNode
}


const Context = createContext<ContextProps|null>(null)

const ContextHook = ({children}:Child) => {

    const [user,setUser] = useState<User|null>(null)

    const login =(name:string) => setUser({name,isLogged:true})
    const logout =()=> setUser(null);   

  return (
    <Context.Provider value={{user,login,logout}}>
      {children}
    </Context.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth=()=>{
    const context = useContext(Context)
    if(!context){
        throw new Error("UseAuth must be used within an AuthProvider")
    }
    return context;
}

export default ContextHook
