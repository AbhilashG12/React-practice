import { useUsers } from "../hooks/useUsers"
import Fetching from "./Fetching"
import Skeleton from "./Skeleton"


const UsersList = () => {

    const {data,isLoading,isFetching} = useUsers()
    if(isLoading) return <Skeleton/>
    // if(error) throw new Error("error")

  return (
    <div>
      {isFetching && <Fetching/>}
      {data.map((user : {id:number,name:string})=>(
        <div className="border p-5 h-20 w-40" key={user.id}>{user.name}</div>
      ))}
    </div>
  )
}

export default UsersList
