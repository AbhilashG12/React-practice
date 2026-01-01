export const fetchUser = async(page:number,role:string)=>{
    const res = await fetch(`https://dummyjson.com/users?page=${page}&role=${role}`);
    if(!res) throw new Error("Cant fetch")
    return res.json()
}

export const createUser = async(user:{username:string})=>{
    const res = await fetch("https://dummyjson.com/users",{
        method  :  "POST",
        body  : JSON.stringify(user),
        headers : {"Content-Type" : "application/json"}
    })
    return res.json()
}