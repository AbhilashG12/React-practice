export const fetchUser = async()=>{
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    if(!res) throw new Error("Cant fetch")
    return res.json()
}

export const createUser = async(user:{name:string})=>{
    const res = await fetch("https://jsonplaceholder.typicode.com/users",{
        method  :  "POST",
        body  : JSON.stringify(user),
        headers : {"Content-Type" : "application/json"}
    })
    return res.json()
}