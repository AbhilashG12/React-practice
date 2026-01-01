import { useUsers } from "../hooks/useUsers"
import Fetching from "./Fetching"
import { Pagination } from "./Pagination"
import Skeleton from "./Skeleton"

const UsersTable = () => {
    const {data,isLoading,isFetching} = useUsers()
    if(isLoading) return <Skeleton/>
  return (
    <div>
      {isFetching && <Fetching/>}
      {data.users.map((u:{id:number,username:string})=>(
        <div key={u.id}>{u.username}</div>
      ))}
      <Pagination/>
    </div>
  )
}

export default UsersTable
