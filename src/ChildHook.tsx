// import {useRef,forwardRef,useImperativeHandle} from "react"


// export interface Imp {
//     focus : ()=>void,
//     clear : ()=>void
// }

// const ChildHook =forwardRef<Imp,{label:string}>((props,ref)=>{
//     const inpRef = useRef<HTMLInputElement>(null);

//     useImperativeHandle(ref, ()=>({
//         focus : ()=>{
//             inpRef.current?.focus()
//         },
//         clear : ()=>{
//             if (inpRef.current) inpRef.current.value = ""
//         }
//     }))

//     return <input ref={inpRef} placeholder={props.label} />
// })

// export default ChildHook


import {useRef,forwardRef,useImperativeHandle} from "react"


export interface Imp {
    focus : ()=>void,
    clear : ()=>void
}

const ChildHook =forwardRef<Imp,{label:string}>((props,ref)=>{
    const inpRef = useRef<HTMLInputElement>(null);

    useImperativeHandle(ref, ()=>({
        focus : ()=>{
            inpRef.current?.focus()
        },
        clear : ()=>{
            if (inpRef.current) inpRef.current.value = ""
        }
    }))

    return <input ref={inpRef} placeholder={props.label} />
})

export default ChildHook
