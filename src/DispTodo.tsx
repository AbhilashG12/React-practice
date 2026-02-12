// import {motion} from "framer-motion"

// interface Props {
//     id:number,
//     text : string,
//     handleDelete : () => void,
//     handleEdit : () =>void
// }
// const DispTodo:React.FC<Props> = ({text,handleDelete,handleEdit}) => {
//   return (
//     <motion.div 
//     className="border p-10 m-10 w-100 rounded bg-blue-300"
//     drag whileDrag={{scale:1.1}} 
//     >
//         <div className="text-2xl ml-15">
//         {text}
//         </div>
//         <hr />
//         <div className="flex gap-40 mt-3">
//         <button onClick={()=>handleDelete()} className="bg-red-600  w-15 cursor-pointer hover:bg-red-500 p-1  rounded">Delete</button>
//         <button onClick={()=>handleEdit()} className="bg-cyan-600  w-15 cursor-pointer hover:bg-cyan-500  p-1  rounded">Edit</button>
//         </div>
//     </motion.div>
//   )
// }

// export default DispTodo


import {motion} from "framer-motion"

interface Props {
    id:number,
    text : string,
    handleDelete : () => void,
    handleEdit : () =>void
}
const DispTodo:React.FC<Props> = ({text,handleDelete,handleEdit}) => {
  return (
    <motion.div 
    className="border p-10 m-10 w-100 rounded bg-blue-300"
    drag whileDrag={{scale:1.1}} 
    >
        <div className="text-2xl ml-15">
        {text}
        </div>
        <hr />
        <div className="flex gap-40 mt-3">
        <button onClick={()=>handleDelete()} className="bg-red-600  w-15 cursor-pointer hover:bg-red-500 p-1  rounded">Delete</button>
        <button onClick={()=>handleEdit()} className="bg-cyan-600  w-15 cursor-pointer hover:bg-cyan-500  p-1  rounded">Edit</button>
        </div>
    </motion.div>
  )
}

export default DispTodo
