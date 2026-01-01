import { useDashStore } from "../../store/dashborad.store"

export const Pagination = () => {
  const page = useDashStore(s => s.page)
  const setPage = useDashStore(s => s.setPage)

  return (
    
    <div>
        <button className="border p-3 rounded" onClick={()=>{setPage(page-1)}}>prev</button>
        <button className="border p-3 rounded" onClick={()=>{setPage(page+1)}}>next</button>
    </div>
  )
}
