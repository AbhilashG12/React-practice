import { useDashStore } from "../../store/dashborad.store"

const RoleFitter = () => {
    const role = useDashStore(s=>s.role);
    const setRole = useDashStore(s=>s.setRole)
  return (
    <select value={role} onChange={e=>setRole(e.target.value)}>
      <option value="all">All</option>
      <option value="admin">Admin</option>
    </select>
  )
}

export default RoleFitter
