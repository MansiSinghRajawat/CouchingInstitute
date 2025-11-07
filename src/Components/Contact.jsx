import React from "react";

const Contact = () => {
  return (
    <div className="p-8 bg-slate-200">
      <h1 className="text-3xl font-serif md:text-4xl font-bold text-center text-gray-900">
        Contact Us
      </h1>

      <div className="flex flex-col md:flex-row justify-center mt-8">
        <div className="md:w-1/2 w-full px-4 flex flex-col space-y-4">
          <label className="text-xl text-gray-700">Your Name</label>
          <input
            type="text"
            className="p-2 border border-black rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <label className="text-xl text-gray-700">Your Email</label>
          <input
            type="email"
           className="p-2 border border-black rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <label className="text-xl text-gray-700">Phone Number</label>
          <input
            type="text"
            className="p-2 border border-black rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <label className="text-xl text-gray-700">Your Message (optional)</label>
          <textarea
            rows="5"
            className="p-2 border border-black rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          ></textarea>

          <button className="p-3 bg-yellow-400 text-black font-bold rounded-md hover:bg-black hover:text-white ">
            Submit
          </button>
        </div>

        <div className="md:w-1/2 w-full md:ml-10 mt-10 md:mt-0 flex flex-col">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7327.127331269371!2d75.03741291785275!3d23.331584965724545!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3963fea37819dc41%3A0xcd1673b4d52a0950!2sAppin%20Ratlam%20Computer%20Training%20Institute!5e0!3m2!1sen!2sin!4v1730121564622!5m2!1sen!2sin"
            width="100%"
            height="400"
            referrerPolicy="no-referrer-when-downgrade"
            className="rounded-lg border border-gray-300"
          ></iframe>

          <div className="mt-5">
            <h3 className="text-xl font-semibold text-gray-900">Address</h3>
            <p className="text-lg text-gray-700">
              <span className="font-bold text-black">Appin Technology Lab</span>
               <br />1st Floor, Satyam Palace New Road, Ratlam 457001 <br />
              Ph: 9340502977, 07412-490524
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
