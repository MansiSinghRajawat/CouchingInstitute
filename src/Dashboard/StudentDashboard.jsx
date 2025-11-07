import React from "react";
import { FaCalendarAlt, FaCheckCircle, FaClock, FaDollarSign, FaProjectDiagram, FaQuestionCircle,
} from "react-icons/fa";
import { GiNotebook } from "react-icons/gi";
import { PiStudentFill } from "react-icons/pi";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { logout } from "../store/Authslice";

const StudentDashboard = () => {

  const user = useSelector(state => state.auth.user);

  
  const navigate = useNavigate();
  const dispatch = useDispatch();

  function handleLogout() {
    dispatch(logout());
    navigate("/login");
  }

  return (


    
    <div className="w-screen min-h-screen bg-gray-950 py-10 px-5 md:px-36 text-white">


      
      <div className="flex flex-col md:flex-row justify-between items-center mb-10">
        <div>
          <h1 className="text-xl md:text-2xl font-bold">
            Hello
            <span className="text-2xl md:text-3xl text-red-600"> {user.username}</span>
          </h1>
        </div>
        <button
          className="mt-3 bg-red-600 hover:bg-red-900 rounded-lg font-bold px-4 py-2 md:px-5 md:py-3 transition-all"
          onClick={handleLogout}
        >
          Log Out
        </button>   
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-gray-800 p-5 rounded-lg flex items-center justify-start shadow-lg">
          <PiStudentFill className="text-green-500 text-5xl mr-5" />
          <div>
            <h2 className="text-2xl font-bold text-yellow-400">
              Profile Overview
            </h2>
            <p>{user.name}</p>
            <p>{user.email}</p>
            <p>{user.mobileno}</p>
          </div>
        </div>
        <div className="bg-gray-800 p-5 rounded-lg flex justify-start items-center shadow-lg">
          <FaCalendarAlt className="text-green-500 text-5xl mr-5" />
          <div>
            <h2 className="text-2xl font-bold text-yellow-400">Upcoming Events</h2>
            <p> 26th Nov 2024 Diwali Party </p>
          </div>
        </div>
      </div>

      <div className="bg-gray-800 p-5 rounded-lg mb-8 flex items-center shadow-lg">
        <GiNotebook className="text-green-500 text-7xl mr-5" />
        <div>
          <h2 className="text-2xl font-bold text-yellow-400 mb-2">
            Course Progress
          </h2>
          <p className="mb-2 text-xl font-bold">{user.course}</p>
          <p className="text-justify mb-4">
           {user.syllabus}
          </p>
          <div className="bg-gray-600 rounded-full h-4 mb-2">
            <div
              className="bg-green-500 h-4 rounded-full"
              style={{ width: `${user.percentage}%` }}
            ></div>
          </div>
          <p>You have completed {user.percentage}% of your syllabus</p>
        </div>
      </div>

      <div className="bg-gray-800 p-5 rounded-lg mb-8 flex items-center shadow-lg">
        <FaClock className="text-green-500 text-4xl mr-4" />
        <div>
          <h2 className="text-2xl font-bold text-yellow-400 mb-3">
            Class Schedule
          </h2>
          <p>
            <span className="font-bold">Batch Timing:</span> {user.batchtime}
          </p>
          <p>
            <span className="font-bold">Faculty:</span> {user.faculty}
          </p>
        </div>
      </div>

      <div className="bg-gray-800 p-5 rounded-lg mb-8 flex items-center shadow-lg">
        <FaDollarSign className="text-green-500 text-4xl mr-3" />
        <div>
          <h2 className="text-2xl font-bold text-yellow-400 mb-2">
            Fees Status
          </h2>
          <p>{user.fees}</p>
        </div>
      </div>

      <div className="bg-gray-800 p-5 rounded-lg mb-8 flex items-center shadow-lg">
        <FaProjectDiagram className="text-green-500 text-4xl mr-3" />
        <div>
          <h2 className="text-2xl font-bold text-yellow-400 mb-2">
            Your New and Pending Projects
          </h2>
          <p>{user.task}</p>
        </div>
      </div>

      <div className="bg-gray-800 p-5 rounded-lg mb-8 flex items-center shadow-lg">
        <FaCheckCircle className="text-green-500 text-4xl mr-3" />
        <div>
          <h2 className="text-2xl font-bold text-yellow-400 mb-2">
            Completed Projects
          </h2>
          <ul className="list-disc ml-6">
            <li>{user.complete}</li>
          </ul>
        </div>
      </div>

      <div className="bg-gray-800 p-5 rounded-lg mb-8 shadow-lg">
        <div className="flex items-start">
          <FaQuestionCircle className="text-green-500 text-4xl mr-3" />
          <div className="w-full">
            <h2 className="text-2xl font-bold text-yellow-400 mb-2">
              Any Query?
            </h2>
            <textarea
              className="w-full bg-gray-700 text-white p-2 rounded-lg mb-4 focus:outline-none"
              rows="3"
              placeholder="Write your query here"
            ></textarea>
            <button className="mt-3 bg-red-600 hover:bg-red-900 rounded-lg font-bold px-4 py-2 md:px-5 md:py-3 transition-all">
              Submit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
