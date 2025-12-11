type HeadingProps={
    children:string
}

const Heading = (props:HeadingProps)=> {
    return <h2 key={props.children}>{props.children}</h2>
}

export default Heading