import { useState } from "react"

type AuthUser={
    name:string,
    email:string
}
export const User=()=>{
const [user, setUser]=useState<null|AuthUser>(null)

const handleLoggedIn=()=>{
   setUser({
    name:"Wasim",
    email:"wasim@live.com"
   })
}
const handleLoggedOut=()=>{
    setUser({
    name:"Logout",
    email:"Logout"
   })
}

return  ( <div>
    <button onClick={handleLoggedIn}>LogIn !</button>
    <button onClick={handleLoggedOut}>LogOut!</button>
    <div>User is {user?.name}</div>
    <div>Email is {user?.email}</div>
</div>
)


}