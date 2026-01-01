import { useQuery } from "@tanstack/react-query"
import { fetchUser } from "../api/users"

export const useUsers=()=>{
    return useQuery({
        queryKey : ["users"],
        queryFn : fetchUser,
        staleTime : 60 * 1000
    })
}