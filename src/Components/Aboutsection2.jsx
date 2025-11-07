import React from "react";
import { FaChessQueen } from "react-icons/fa";
import { MdWatchLater } from "react-icons/md";
import { PiChalkboardTeacherBold } from "react-icons/pi";
import { FaHandsHelping } from "react-icons/fa";
import { PiStudentFill } from "react-icons/pi";
import { FaStar } from "react-icons/fa";
import { FaPeopleArrows } from "react-icons/fa";
import { MdOutlineFeed } from "react-icons/md";
import { CiDollar } from "react-icons/ci";
import { IoStopwatchSharp } from "react-icons/io5";

const features = [
  { icon: <FaChessQueen className="text-black text-2xl" />, text: "Modern Infrastructure" },
  { icon: <MdWatchLater className="text-black text-2xl" />, text: "5 years+ Experience in Job-Oriented Training" },
  { icon: <PiChalkboardTeacherBold className="text-black text-2xl" />, text: "Experienced Trainers" },
  { icon: <FaHandsHelping className="text-black text-2xl" />, text: "Hands-on Training" },
  { icon: <PiStudentFill className="text-black text-2xl" />, text: "500+ Students Trained" },
  { icon: <FaStar className="text-black text-2xl" />, text: "150+ Placement Nationwide" },
  { icon: <FaPeopleArrows className="text-black text-2xl" />, text: "Placement Assistance" },
  { icon: <MdOutlineFeed className="text-black text-2xl" />, text: "Feedback Mechanism" },
  { icon: <CiDollar className="text-black text-2xl" />, text: "Affordable Fees" },
  { icon: <IoStopwatchSharp className="text-black text-2xl" />, text: "Flexible Timings" },
];

const Aboutsection2 = () => {
  return (
    <div className="w-full h-auto bg-gray-800">

    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="w-full mb-8">
        <h1 className="text-3xl md:text-3xl font-serif font-bold text-center text-white mb-6">
          Why Choose Us?
        </h1>
        <p className="text-lg md:text-xl font-serif text-white leading-relaxed text-justify">
        Appin Computer Institute is undoubtedly committed to providing its clients with the best education and training. To ensure this, Appin Computer Classes in ratlam also makes use of the following all possible methods that set it apart as one of the best software-based training institutes.
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        {features.map((feature, index) => (
            <div key={index} className="flex items-center gap-5">
            <span className="bg-yellow-400 p-2 rounded-full">{feature.icon}</span>
            <h3 className="text-lg md:text-xl font-serif font-bold text-white leading-relaxed">
              {feature.text}
            </h3>
          </div>
        ))}
      </div>
    </div>
        </div>
  );
};

export default Aboutsection2;
