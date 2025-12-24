
import { useState,useEffect,useMemo,useCallback,useLayoutEffect,useRef,useReducer } from "react";
import { useLocalStorage } from "./LocalStorage";
import { useFetch } from "./Fetch";

// Oont forget 2 more hooks , useTransition and useDeferredValues too

import ChildHook from "./ChildHook";
import { type Imp } from "./ChildHook";

type State = {
    count : number
}

interface Todo {
  id: number;
  title: string;
}

type Action = 
    | {type : "increment"} 
    | {type : "decrement"} 
    | {type : "multiply"} 
    | {type : "divide"};


const Hooks = () => {
    const [data1,setdata] = useState("");

    const [num1,setnum1] = useState(0);
    const [num2,setnum2] = useState(0);

    const [cnt,setCnt] = useState(0);

    const [count,setCount] = useState(0);
    const countref = useRef(0);

    const [width,setWidth] = useState(0);
    const elem = useRef<HTMLDivElement>(null);

    const [state,dispatch] = useReducer(reducer,{count:0});

    const controlRef = useRef<Imp>(null)

    const [name,setName] = useLocalStorage<string>("username","Abhilash");

    const {data} = useFetch<Todo>("https://jsonplaceholder.typicode.com/todos/1")




    function reducer(state:State,action:Action):State{
        switch(action.type){
            case "increment" :
                return {count : state.count+1};
            case "decrement" :
                return {count : state.count-1};
            case "multiply" :
                return {count : state.count*2};
            case "divide" : 
                return {count : state.count/2};
            default :
                return state
        }
    }


    useLayoutEffect(()=>{
        if(elem.current){
            setWidth(elem.current.offsetWidth)
        }
    },[])

    const handleAdd=()=>{
        setCount(count+1);
        countref.current += 1;
        console.log("Button clicked : ",countref.current,"times")
    }

    const called = useCallback(()=>{
        setCnt(cnt+1)
    },[cnt])

    const memVal = useMemo(()=>{
        console.log("Running calculation")
        return num1+num2;
    },[num1,num2])
    
    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/todos/1").then(res=>res.json()).then(val=>setdata(val))
    },[])

  return (
    <div className="text-2xl flex gap-3 flex-col">
        <div>
            <h1 className="text-2xl">useEffect hook</h1>
            <p>The fetched value is : {data1.title}</p>
        </div>
        
        <div className="text-2xl">
            <h1>useMemo Hook</h1>
            <div className="flex flex-col gap-2">
                <input type="number" className="border" value={num1} onChange={e=>setnum1(parseInt(e.target.value))} />
                <input type="number" className="border" value={num2} onChange={e=>setnum2(parseInt(e.target.value))} />
                <p>The sum of the given numbers is : {memVal}</p>
            </div>
        </div>

        <div>
            <h1>useCallback Hook</h1>
            <p>The Count value is : {cnt}</p>
            <button onClick={called} className="border bg-blue-300 p-2 rounded ">click</button>

        </div>

        <div>
            <h1>useRef Hook</h1>
            <p>The number is {count}</p>
            <button onClick={()=>{handleAdd()}}>click</button>

        </div>

        <div>
            <h1>useLayouteffect Hook</h1>
            <div className="w-100" ref={elem}>
                <p>The width of the div is : {width}</p>
            </div>
        </div>

        <div>
            <h1>useReducer Hook</h1>
            <div className="flex gap-3">
                <button onClick={()=>dispatch({type:"increment"})}>+</button>
                <button onClick={()=>dispatch({type:"decrement"})}>-</button>
                <button onClick={()=>dispatch({type:"multiply"})}>*</button>
                <button onClick={()=>dispatch({type:"divide"})}>/</button>
            </div>
            <p>The count value is : {state.count}</p>
        </div>
        <div>
            <h1>useImperativeHandle Hook</h1>
            <div>
                <ChildHook ref={controlRef} label="Type Here"/>
                <button onClick={()=>controlRef.current?.clear()}>clear Child Input</button>
            </div>
        </div>
        <div>
            <h1>custom hook : useLocalStorage</h1>
            <input type="text" value={name} onChange={e=>setName(e.target.value)} />
            <button onClick={()=>{setName("Abhilash")}}>Reset</button>
        </div>
        <div>
         {data?.title}
        </div>
    </div>
  )
}

export default Hooks
