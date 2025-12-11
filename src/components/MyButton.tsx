
type ButtonProps={
    title:string
    handleClick : (event:React.MouseEvent<HTMLButtonElement>)=> void
}
const MyButton=(props:ButtonProps)=>{
    return <button onClick={props.handleClick}>{props.title}</button>
}

export default MyButton;