import { useQuery } from "@tanstack/react-query"
import { fetchUser } from "../api/users"
import { useDashStore } from "../../store/dashborad.store"

export const useUsers=()=>{
    const {page,role} = useDashStore()
    return useQuery({
        queryKey : ["users",page,role],
        queryFn : ()=> fetchUser(page,role),
        placeholderData : (previousData) => previousData
    })
}