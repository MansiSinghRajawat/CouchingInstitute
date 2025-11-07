import React from 'react'
import { FaRegCopyright } from "react-icons/fa";


const Footer = () => {
  return (

    <div className='flex justify-center p-3 bg-yellow-400 text-black font-bold
    font-serif'>
        <h1>Copyright </h1>
        <FaRegCopyright className='mt-1 m-1' />
        <h1> 2024 </h1>
    </div>
  )
}

export default Footer