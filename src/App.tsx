


import './App.css'

import Greet from './components/Great'


import Heading from './components/Heading'

import Status from './components/Status'


import { ThemeConstProvider } from './components/context/ThemeContext'
import { Box } from './components/context/Box'
import { UserContextProvider } from './components/context/UserContext'
import { User } from './components/context/User'
import { Counter } from './components/class/Counter'
import { Private } from './components/auth/Private'
import { Profile } from './components/auth/Profile'
import { List } from './components/generics/Lists'


function App() {
    // const personName={
    //   firstName:'Zain',
    //   lastName:'akram'
    // }

    // const namelist=[
    //   {
    //     firstName:'Hammad',
    //     lastName:'Hassan'
    //   },
    //   {
    //     firstName:'Fakhar',
    //     lastName:'Abbas'
    //   },
    //   {
    //     firstName:'Ali',
    //     lastName:'Annas'
    //   }
    // ]

  return (
    <>
      <ThemeConstProvider>
      <Box/>
     </ThemeConstProvider>
     <Counter message='The Count value is '/>
      <Private isLoggedIn ={true} component={Profile}/>
    
      <Greet name='Wasim!' messageCount={20} isLoggedIn={true}/>
      {/* <PersonList names={namelist}/> */}
      {/* <Person name={personName}/> */}
      {/* <LoggedIn/> */}
      {/* <User /> */}
      <UserContextProvider>
        <User/>
      </UserContextProvider>
      <Status status='error' />
      <Heading>PlaceHolder Text</Heading>
      <List items={['Wasim','Ali','Hammad','Anas','Hassan','Riaz']} onClick={(item)=>console.log(item)}/>
      {/* <Input value='Enter Data' handleChange={(event)=> console.log(event)}/> */}
 
      {/* <MyButton title='Click Me!' handleClick={(event)=>{
        console.log('Button Clicked! ',event)
      }}/> */}
    </>
  )
}

export default App
