type GreetProps ={
    name : string
    messageCount:number
    isLoggedIn:boolean
}
const Greet=(props:GreetProps)=>{

    return <h2>
        {
            props.isLoggedIn? `Hello ${props.name} You have ${props.messageCount} Unread Messags`
            :`Hello Guest`
        }
    </h2>
}

export default Greet;