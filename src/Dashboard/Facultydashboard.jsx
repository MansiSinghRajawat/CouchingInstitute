import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { logout } from "../store/Authslice";
import { FaChalkboardTeacher, FaTasks } from "react-icons/fa";
import { PiStudent } from "react-icons/pi";
import userdata from "../UserData.json";
import { MdDelete, MdOutlineMessage, MdUpdate } from "react-icons/md";
import { IoNotifications } from "react-icons/io5";

const Facultydashboard = () => {
  const user = useSelector((state) => state.auth.user);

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
            Welcome Sir
            <span className="text-2xl md:text-3xl text-red-600">
              {" "}
              {user.username}
            </span>
          </h1>
        </div>
        <button
          className="mt-3 bg-red-600 hover:bg-red-900 rounded-lg font-bold px-4 py-2 md:px-5 md:py-3 transition-all"
          onClick={handleLogout}
        >
          Log Out
        </button>
      </div>

      <div className="bg-gray-800 p-5 rounded-lg flex items-center justify-start shadow-lg mb-5">
        <FaChalkboardTeacher className="text-green-500 text-5xl mr-5" />
        <div>
          <h2 className="text-2xl font-bold text-yellow-400 py-2">
            Profile Overview
          </h2>
          <p className="font-semibold">
            Name : <span className="px-5 font-bold"> {user.name} </span>
          </p>
          <p className="font-semibold py-1">
            Email : <span className="px-6 font-bold"> {user.email} </span>
          </p>
          <p className="font-semibold">
            Mobile : <span className="px-3 font-bold">{user.mobileno}</span>
          </p>
        </div>
      </div>

      <div className="bg-gray-800 p-5 rounded-lg flex items-center justify-start shadow-lg mb-5">
        <div className="flex items-center mb-5">
          <div>
            <IoNotifications className="text-green-500 text-5xl mr-5" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-yellow-400 py-2">
              Any Message or Notice by Director
            </h2>
          </div>
        </div>
      </div>

      <div className="bg-gray-800 p-5 rounded-lg shadow-lg">
        <div className="flex items-center mb-5">
          <PiStudent className="text-green-500 text-5xl mr-5" />
          <h2 className="text-2xl font-bold text-yellow-400 py-2">
            Your Student List
          </h2>
        </div>
        <button className="rounded-lg bg-red-600 px-3 py-2 font-semibold mb-3">
          Add Student
        </button>
        <div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-700 text-white font-semibold">
                <tr>
                  <th className="p-2">Username</th>
                  <th className="p-2">Student Name</th>
                  <th className="p-2">Mobile No.</th>
                  <th className="p-2">Course</th>
                  <th className="p-2">Batch Time</th>
                  <th className="p-2">Teacher</th>
                  <th className="p-2">Add or Delete</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-600">
                {userdata.students.map((user, index) => (
                  <tr key={index}>
                    <td className="p-2">{user.username}</td>
                    <td className="p-2">{user.name}</td>
                    <td className="p-2">{user.mobileno}</td>
                    <td className="p-2">{user.course}</td>
                    <td className="p-2">{user.batchtime}</td>
                    <td className="p-2">{user.faculty}</td>
                    <td>
                      <button className="p-2 bg-green-500 rounded-md">
                        <MdUpdate />
                      </button>
                      <button className="p-2 m-1 bg-red-500 rounded-md">
                        <MdDelete />{" "}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="bg-gray-800 p-5 rounded-lg shadow-lg mt-5">
        <div className="flex items-center mb-5">
          <MdOutlineMessage className="text-green-500 text-5xl mr-5" />
          <h2 className="text-2xl font-bold text-yellow-400 py-2">
            Student Messages
          </h2>
        </div>
      </div>

      <div className="bg-gray-800 p-5 rounded-lg shadow-lg mt-5">
        <div className="flex items-center mb-5">
          <FaTasks className="text-green-500 text-5xl mr-5" />
          <h2 className="text-2xl font-bold text-yellow-400 py-2">
            Create Task and Project for Students
          </h2>
        </div>
        <input type="text" placeholder="username" className="rounded-lg p-2 bg-gray-700 mb-3" />
        <textarea className="w-full p-3 bg-gray-700 text-white rounded-lg"></textarea>
        <button
          className="mt-3 bg-red-600 hover:bg-red-900 rounded-lg font-bold px-4 py-2 md:px-5 md:py-3 transition-all"
          >
          Submit
        </button>
      </div>
    </div>
  );
};

export default Facultydashboard;
