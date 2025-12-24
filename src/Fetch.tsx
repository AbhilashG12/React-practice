import { useState,useEffect } from "react";

export function useFetch<T>(url:string){

    const [data,setData] = useState<T|null>(null)
    const [loading,setLoading] = useState<boolean>(true)
 


    useEffect(()=>{
        setLoading(true)
        

        const controller = new AbortController();

        const fetchData =async()=>{
            try{
                const resp = await fetch(url,{signal:controller.signal})
                if(!resp.ok){
                    throw new Error("Error : ")
                }
                const result = await resp.json()
                setData(result)

            }catch(err){
                console.log("There is an error ", err)
            }finally{
                setLoading(false)
            }
        }

        fetchData()

    },[url])

    return { data, loading };
}