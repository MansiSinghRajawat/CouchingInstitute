import React, { useState } from "react";

const paragraphStyles = {
  WebkitLineClamp: 5,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',
  display: '-webkit-box',
};

const Aboutsection1 = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-serif md:text-3xl font-bold text-center text-gray-900 mb-6">
        About Appin Computer Training Institute, Ratlam
      </h1>
      <p
        style={isOpen ? {} : paragraphStyles} 
        className="text-lg md:text-xl font-serif text-gray-700 leading-relaxed text-justify"
      >
        Appin Computer Institute is a team with a complete IT services profile
        including Training, Development, Placement, Maintenance, Support, IT
        Infrastructure, QA, Training, Staffing, Process Engineering, and Digital
        Marketing. Our team with a wide spectrum of technology skills and
        supported with a well-defined delivery process. Appin team has a reliable
        and efficient global delivery model. We are well versed in creating the
        right engagement structures and give flexible options to the customers.
        Rich experience in solution definition leveraging SAS model. The team is
        well acquainted with experience in delivering services worldwide and
        hence demonstrates high culture sustainability and good people engagement
        skills.
        <br />
        <br />
        Founded in 2018, Appin is a software development company specializing in
        recruitment & training services in Ratlam, Madhya Pradesh. Appin Computer
        Institute is a one-stop shop for information technology (IT), third-party
        testing, recruitment & training services. We provide services in
        education, development, and consultancy under a single umbrella.
        <br />
        <br />
        We are currently providing 50+ courses with experienced professionals.
        Appin training programs continuously strive towards excellence in
        education, training, research, and consultancy in the fields of
        Management and Information Technology with a mission of offering
        value-based education. Having completed 5 successful years in the
        industry, Appin has built a reputation owing to our expertise in the
        delivery of effective high-end customized training from dots to
        dimensions.
      </p>
      <div className="flex justify-end">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="text-lg md:text-xl font-serif underline m-0 p-1 bg-yellow-400 border-black border-2 border-solid rounded-md text-black  mt-2"
        >
        {isOpen ? 'Show less' : 'Read More..'}
      </button>
        
              </div>


    </div>
  );
};

export default Aboutsection1;
