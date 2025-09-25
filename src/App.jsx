import { Route, Routes } from "react-router-dom"
import AddCabasho from "./component/Add"
import Home from "./component/home"
import Display from "./component/display"

function App(){
     return <div>
<Routes>
    <Route path="/" element={<Display/>}/>
    <Route path="/AddCabasho" element={<AddCabasho/>}/>
    <Route path="/Home" element={<Home/>}/>
</Routes>
    </div>
}export default App