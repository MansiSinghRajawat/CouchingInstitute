import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Courses = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 1000,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <div className="m-5">
     <h1 className="text-3xl font-serif md:text-4xl font-bold text-center text-gray-900  mt-3">
        Courses
      </h1>

    <div className="container mx-auto px-4">
      <div className="mt-2">
        <Slider {...settings}>
          {data.map((d, index) => (
            <div
            key={index}
            className="bg-white text-black rounded-2xl shadow-md border-2 border-black flex flex-col h-[520px] ">
              <div className="h-40 rounded-t-xl bg-yellow-400 flex justify-center items-center">
                <img src={d.img} alt={d.name} className="w-32 h-32 rounded-full" />
              </div>
              <div className="flex flex-col justify-between p-4 flex-grow">
                <h2 className="text-lg font-bold font-serif">Course Name: {d.name}</h2>
                <br />
                <h3 className="text-md font-semibold font-serif">Duration: {d.Duration}</h3>
                <br />
                <p className="text-sm  font-serif"> <span className="font-bold">Syllabus : </span>{d.Discription}</p>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
          </div>
  );
};

const data = [
  {
    img: 'basicComputerCourse.jpg',
    name: "Basic Computer Course",
    Duration: "6 Months",
    Discription: "Fundamentals of Computer, Basic of Windows, PC Package, MS Office, Internet Surfing, Hindi Typing, English Typing Tally Prime Tally ERP 9 with GST",
  },
  {
    img: 'graphicdesign.jpg',
    name: "Graphic Design",
    Duration: "3 Months",
    Discription: "Photoshop, Corel Draw, Pagemaker",
  },
  {
    img: 'websitedevloper.jpg',
    name: "Full Stack Development Diploma",
    Duration: "12 Months",
    Discription: "C Programming, C++ Programming, Core Java Adavance Java, Android Application, Development, HTML, CSS-Bootstap, JavaScript, JQuery, Node Js, React Js, PHP,Laravel, MYSql, Wordpress, Python",
  },
  {
    img: 'mernstack.jpg',
    name: "MERN Stack Website Development",
    Duration: "6 Months",
    Discription: "HTML, CSS-Bootstap, Javascript, Node JS, React JS, Mongo.DB, Express JS",
  },
  {
    img: 'Cybersecurity.jpg',
    name: "Cyber Security Diploma",
    Duration: "12 Months",
    Discription: "Python/CC++, HTML, CSS, JavaScript, PHP, MySql, Networking, Linux, Phase of Hacking, Viruses and worms, Intro to Cyber Security, Data Security, Network Security, Web Security, Communication Security, Desktop and Server Security, Vulnerability Assessment, Penetration Testing, OWASP Top10, Bug Bounty Hunting, Cyber Laws and IT Acts",
  },
  {
    img: 'digitalmarket.jfif',
    name: "Digital Marketing",
    Duration: "2 Months",
    Discription: "Search Engine Optimization, Search Engine Marketing, Social Media Optimization, Social Media Marketing, Content Creation, Blogging, Affiliate Marketing, Email Marketing, Freelancing, Classified Posting",
  },
  {
    img: 'CCimag.png',
    name: "C C++ Programming Language",
    Duration: "2 Months",
    Discription: "C and C++ Programming Languages",
  },
  {
    img: 'Tally.png',
    name: "Tally",
    Duration: "2 Months",
    Discription: "Tally ERP 9 with GST and Tally Prime",
  },
];

export default Courses;
