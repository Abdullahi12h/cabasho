import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Display() {
  const [data, setData] = useState([]);

  const handReadData = () => {
    axios.get("http://localhost:3000/read/cabasho").then((res) => {
      setData(res.data);
    });
  };

  useEffect(() => {
    handReadData();
  }, []);

  const handleDalete = (id) => {
    axios.delete(`http://localhost:3000/delete/cabasho/${id}`).then(() => {
      alert("success delete");
      handReadData();
    });
  };

  return (
    <>
      <div className="flex">
        {/* Sidebar */}
        <div className="bg-blue-800 h-[730px] w-52">
          <ul className="text-white font-semibold text-2xl py-1 px-6 pt-24 space-y-10">
            <li></li>
            <li>
              <Link to="/Home">Customer</Link>
            </li>
          </ul>
        </div>

        {/* Main Content */}
        <div
          className="
            ml-[100px] mt-5 mr-4 
            grid grid-cols-4 gap-8 
            text-center font-semibold
          "
        >
          {data.length > 0 ? (
            data.map((item) => (
              <div
                key={item._id}
                className="bg-green-500 h-[300px] w-full text-black font-semibold rounded-lg p-4"
              >
                <h1 className="text-2xl mb-2">
                  <span className="text-3xl font-semibold text-black">
                    Name:{" "}
                  </span>
                  {item.Name}
                </h1>
                <h1 className="text-2xl mb-2">
                  <span className="text-3xl font-semibold text-black">
                    Address:{" "}
                  </span>
                  {item.address}
                </h1>
                <h1 className="text-2xl mb-2">
                  <span className="text-3xl font-semibold text-black">
                    TextArea:{" "}
                  </span>
                  {item.texteArea}
                </h1>
                <div className="mt-4">
                  <i className="fa-solid fa-edit text-red-800 mr-4"></i>
                  <i
                    onClick={() => handleDalete(item._id)}
                    className="fa-solid fa-trash text-green-700 cursor-pointer"
                  ></i>
                </div>
              </div>
            ))
          ) : (
            <h1>ther's no data</h1>
          )}
        </div>
      </div>
    </>
  );
}

export default Display;
