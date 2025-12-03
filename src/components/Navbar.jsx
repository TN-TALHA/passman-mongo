import React from 'react'

const Navbar = () => {
    return (
        <nav className='bg-gray-900 flex justify-between items-center  text-white '>
            <div className="logo font-bold text-2xl ">

                <span className='text-green-700'>&lt; </span>
                Pass
                <span className='text-green-700'>OP/ &gt; </span>

            </div>

            <button className='text-white bg-green-700 my-5 rounded-full flex justify-center items-center'>

                <img className='invert w-10 p-1' src="/icons/github.svg" alt="" />
                <span className='font-bold px-2'>GitHub</span>

            </button>
        </nav>
    )
}

export default Navbar
