import { Link } from "react-router-dom"

function Home(){
  return  <>
  <div id="home">
      <h1 className="text-3xl text-center text-white bg-blue-800 h-12 w-ful ">Online Complanits Management System </h1>
     <Link to="/AddCabasho"> <button className="bg-blue-400 w-52 h-12 text-3xl text-white font-semibold rounded-lg mt-52 ml-[500px]">Cabasho</button></Link>
</div>

  </>

}
export default Home
