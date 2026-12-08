import { Routes,Route} from "react-router-dom"
import { Login } from "./login"
import { Register } from "./register"
import { Enquiry } from "./enquiry"
import { Admin } from "./admindash"
import { Detail } from "./detail"


 export const Siteroute=()=>{

    return(
        <>
        <Routes>
<Route path="/" element={<Login/>}></Route>
<Route path="/register" element={<Register/>} ></Route>
<Route path="/enquiry" element={<Enquiry/>}></Route>
<Route path="/admin" element={<Admin/>}></Route>
<Route path="/detail" element={<Detail/>}></Route>
        </Routes>
        
        </>
    )
}