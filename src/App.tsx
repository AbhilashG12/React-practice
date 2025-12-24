import Hooks from "./Hooks"
import Navbar from "./Navbar"
import Todos from "./Todos"
import ContextHook from "./ContextHook"


const App = () => {
  return (
    <ContextHook >
      <Navbar/>
      <div className="flex ">
      <Todos/>
      <Hooks/>
      </div>
    </ContextHook>
  )
}

export default App
