import { useState } from "react"
import DispTodo from "./DispTodo";
import { useAuth } from "./ContextHook";

interface Todo {
    id : number,
    text : string,
    completed : boolean
}


const Todos = () => {
    
    const {user,logout} = useAuth()
    
    const [input,setInp] = useState("");
    const [todos,setTodos] = useState<Todo[]>([]);
    const [editId,setEditId] = useState<number|null>(null);
    const [editText,setEditText] = useState("");



    const handleAdd=()=>{
        setTodos([...todos,{id:Date.now(),text:input,completed:false}])
        setInp(" ")   
    }

    const handleDelete=(id:number)=>{
        setTodos(todos.filter(todo=>todo.id!==id))
    }

    const handleEdit=(id:number,text:string)=>{
        setEditId(id);
        setEditText(text);
    }

    const handleSave=(id:number)=>{
        setTodos(todos.map(todo=>todo.id==id?{...todo,text:editText}:todo))
        setEditId(null)
    }

  return (
    <div className="border w-dvh h-165">
     <h1 className="text-2xl">Welcome to practice session where you will become a senior dev</h1>
     <div className="border mt-5 w-90 bg-cyan-100 h-40 rounded-xl">
        <h1 className="ml-30 text-2xl">Todo</h1>
        <input type="text" className="border bg-white ml-10" value={input} onChange={e=>setInp(e.target.value)} />
        <button className="bg-cyan-600  w-15 cursor-pointer hover:bg-cyan-500 ml-10 p-1 rounded" onClick={handleAdd}>Add</button>
        
     </div>
     {todos.map((todo)=>(
        
        <li key={todo.id}>
            {editId==todo.id?(
            <div className="border p-10 m-10 w-100 rounded bg-blue-300">
                <input type="text" className="border bg-white ml-10" value={editText} onChange={e=>setEditText(e.target.value)}/>
                <button className="bg-cyan-600  w-15 cursor-pointer hover:bg-cyan-500 ml-10 p-1 rounded" onClick={()=> handleSave(todo.id)}>Save</button>
            </div>
        ):(

            <DispTodo text={todo.text} handleDelete={()=>handleDelete(todo.id)} id={todo.id} handleEdit={()=>handleEdit(todo.id,todo.text)}/>
        )}
        </li>
     ))}
     <div>
    <div>
        <LoginButton/>
    </div>
     <nav>
        {user?.isLogged?(
            <button onClick={logout} className="border">Logout User : {user.name}</button>
        ):(
            "Please Login"
        )}
     </nav>

     </div>
    </div>
  )
}

function LoginButton(){
    const {login} = useAuth();

    return <button className="border" onClick={()=>login("Alex")}>Login as Alex</button>
}

export default Todos
