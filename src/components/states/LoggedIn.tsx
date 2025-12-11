import { useState } from "react"

export const LoggedIn=()=>{
const [isLoggedIn, setIsLoggedIn]=useState(false)

const handleLoggedIn=()=>{
    setIsLoggedIn(true)
}
const handleLoggedOut=()=>{
    setIsLoggedIn(false)
}

return  ( <div>
    <button onClick={handleLoggedIn}>LogIn !</button>
    <button onClick={handleLoggedOut}>LogOut!</button>
    <div>User is {isLoggedIn? "Loged In" : "logged out"}</div>
</div>
)


}