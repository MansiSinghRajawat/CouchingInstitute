import React from 'react'

const Midhome = () => {

  



  return (
    <>
    <div 
      className='relative h-auto w-full bg-contain bg-center bg-no-repeat flex items-center justify-center'
      style={{ backgroundImage: `url('/img1.png')` }}  >
      <div className='absolute inset-0 bg-black bg-opacity-80'></div>
      
      <div className='relative z-10 text-center text-white px-5'>
        <h1 className='text-4xl md:text-7xl font-bold mb-8 mt-20 '>
          The Computer Training Institute, Ratlam
        </h1> 
        <h3 className='text-2xl md:text-3xl text-white font-semibold m-5 '>
          india's No. 1 Computer Training Institute
        </h3>
        <h4 className='text-xl md:text-2xl text-green-500 font-medium m-3 underline'>
          #HarBandaCodingKrega
        </h4>
        <button className='duration-1000 mb-20 text-black p-3 border-solid border-2  rounded-md bg-yellow-500 font-bold m-5 hover:bg-black hover:text-white' >            <a href="#contactus">Contact Us</a></button>
      </div>
    </div>
  </>
 )
}

export default Midhome