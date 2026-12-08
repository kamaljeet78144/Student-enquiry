import { useEffect, useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { Login } from './assets/components/login'
import { Siteroute } from './assets/components/siteroutes'
import { Logincontext } from './assets/components/logincontext'

function App() {
  const [count, setCount] = useState(0)
  const[usertype,setusertype]=useState("User")
  const[loggedin,setloggedin]=useState(false)
  const[userid,setuserid]=useState("")


  useEffect(()=>{
    const rolefind=JSON.parse(localStorage.getItem("user"))
    if(rolefind){
      if(rolefind.userrole=="user"){
        setusertype("User")
        setloggedin(true)
        setuserid(rolefind.useridd)
      }
      else{
        setusertype("Admin")
        setloggedin(true)
      }
    }
  } ,[])

  return (
    <>
<Logincontext.Provider  value={[usertype,setusertype,loggedin,setloggedin,userid,setuserid]}>
 <Siteroute>
      
    </Siteroute>
</Logincontext.Provider>

   
    </>
  )
}

export default App
