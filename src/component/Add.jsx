import axios from "axios"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

function AddCabasho(){
    const [name,setName]=useState("")
    const [address,setaddress]=useState("")
    const [textArea,settextArea]=useState("")
     const nave =useNavigate()
const hadlePoast=(e)=>{
    e.preventDefault()
    axios.post("http://localhost:3000/create/cabasho",{
       
        "Name":name,
        "address":address,
        "texteArea":textArea,
    }).then(()=>{
        alert("success registration")
        nave("/")
    })
}
      return  <>
      <div id="home">
      <h1 className="text-3xl text-center text-white bg-blue-800 h-12 w-ful ">Online Complanits Management System </h1>
       
       <div className="flex justify-center items-center h-screen">  <form  className="bg-blue-700  w-[65%] h-[500px] rounded-2xl p-10 ">
    <input value={name}onChange={(e)=> setName(e.target.value)} className="w-80 h-10 rounded-lg pl-3 text-2xl " type="text" placeholder="Enter name" /><br /><br />
    <input value={address}onChange={(e)=>setaddress(e.target.value)} address="w-80 h-10 rounded-lg pl-3 text-2xl " type="text" placeholder="Enter Address" /><br /><br />
    <textarea value={textArea}onChange={(e)=>settextArea(e.target.value)} rows="5" cols="40" />
    <button onClick={hadlePoast} className="bg-white px-12 py-2 rounded-lg my-6 ml-52 text-3xl text-black">dir cabashada </button>

</form>
    </div>
      </div>

    </>
}export default AddCabasho