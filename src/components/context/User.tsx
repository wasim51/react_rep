import { useContext } from "react"
import { UserContext } from "./UserContext"


export const User=()=>{
const userContext=useContext(UserContext)
const handleLoggedIn=()=>{
    if (userContext)
    {
        userContext.setUser({
            name :"Wasim",
            email:'wasim@live.com'
        })
    }
}
const handleLoggedOut=()=>{
    if(userContext){
        userContext.setUser(null)
    }
}

return  ( <div>
    <button onClick={handleLoggedIn}>LogIn !</button>
    <button onClick={handleLoggedOut}>LogOut!</button>
    <div>User is {userContext?.user?.name}</div>
    <div>Email is {userContext?.user?.email}</div>
</div>
)


}