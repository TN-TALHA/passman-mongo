import React from 'react'
import { useRef, useState, useEffect } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';



const Manager = () => {
    const ref = useRef();
    const PasswordRef = useRef();

    const [form, setform] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setPasswordArray] = useState([])

    const getPasswords = async () => {

        let req = await fetch("http://localhost:3000/")
        let passwords = await req.json()
        console.log(passwords)
        setPasswordArray(passwords)


    }


    useEffect(() => {

        getPasswords()

    }, [])

    const copyText = (text) => {

        toast('Copied To Clipboard!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
        });
        navigator.clipboard.writeText(text)

    }

    const showpassword = () => {


        if (ref.current.src.includes("icons/view.png")) {

            ref.current.src = "icons/hide.png";
            PasswordRef.current.type = "password"

        } else {

            ref.current.src = "icons/view.png";
            PasswordRef.current.type = "text"

        }
    }


    const savePassword = async () => {

        await fetch("http://localhost:3000/", {
            method: "DELETE", headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id:form.id })
        })



        setPasswordArray([...passwordArray, { ...form, id: uuidv4() }])

        await fetch("http://localhost:3000/", {
            method: "POST", headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...form, id: uuidv4() })
        })

        setform({ site: "", username: "", password: "" })
    }

    const deletePassword = async (id) => {

        setPasswordArray(passwordArray.filter(item => item.id !== id))
        let res = await fetch("http://localhost:3000/", {
            method: "DELETE", headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id })
        })


    }

    const editPassword = (id) => {

        setform({...passwordArray.filter(i => i.id === id)[0], id: id})
        setPasswordArray(passwordArray.filter(item => item.id !== id))

    }


    const handlechange = (e) => {

        setform({ ...form, [e.target.name]: e.target.value })

    }




    return (
        <>

            <ToastContainer
                position="bottom-center"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="colored"
            />

            <div className="absolute top-0 -z-10 h-full w-full bg-white"><div className="absolute bottom-auto left-auto right-0 top-0 h-[500px] w-[500px] -translate-x-[30%] translate-y-[20%] rounded-full bg-[rgba(69,204,130,0.5)] opacity-50 blur-[80px]"></div></div>


            <div className="px-4 py-6 max-w-screen-sm mx-auto md:max-w-3xl lg:max-w-5xl md:px-6 lg:px-10">

                <h1 className='font-bold text-2xl  text-center'>
                    <span className='text-green-700'>&lt; </span>
                    Pass
                    <span className='text-green-700'>OP/ &gt; </span>



                </h1>
                <p className='text-green-700 text-xl  text-center'>Your own password manager</p>
                <div className=' flex flex-col p-4 gap-8 items-center'>
                    <input value={form.site} onChange={handlechange} placeholder='Enter Website URL' name='site' type="text" className=' border w-full border-green-500 text-black rounded-full px-4 py-1' />
                    <div className="flex w-full gap-8">
                        <input value={form.username} onChange={handlechange} placeholder='Enter Username' name='username' type="text" className='  px-2 border border-green-500 text-black w-full rounded-full' />

                        <div className='relative'>
                            <input ref={PasswordRef} value={form.password} onChange={handlechange} placeholder='Enter Password' name='password' type="password" className='px-2 w-full border border-green-500 text-black rounded-full' />
                            <span className='absolute right-[5px] cursor-pointer' onClick={showpassword}>
                                <img ref={ref} className='p-1' width={30} src="icons/hide.png" alt="" />
                            </span>

                        </div>
                    </div>

                    <button onClick={savePassword} className='flex border border-green-600 justify-center items-center bg-green-400 rounded-full w-fit py-2 px-4 hover:bg-green-300'>
                        <lord-icon
                            src="https://cdn.lordicon.com/efxgwrkc.json"
                            trigger="hover">
                        </lord-icon>
                        Save
                    </button>
                </div>

                <div className="passwords">
                    <h2 className='font-bold text-2xl py-4'>Your Passwords</h2>

                    {passwordArray.length === 0 && <div>NO Passwords to show</div>}
                    {passwordArray.length != 0 && (

                        <div className='overflow-x-auto w-full'>
                            <table className="table-auto min-w-full rounded-md ">
                                <thead className='bg-green-800 text-white'>
                                    <tr>
                                        <th className='py-2'>Site</th>
                                        <th className='py-2'>Username</th>
                                        <th className='py-2'>Password</th>
                                        <th className='py-2'>Actions</th>
                                    </tr>
                                </thead>
                                <tbody className='bg-green-100'>

                                    {passwordArray.map((item, index) => {

                                        return <tr key={index}>
                                            <td className=' border border-white py-2 text-center'>
                                                <div className='flex items-center justify-center'>

                                                    <a href={item.site} target='_blank'>{item.site}</a>
                                                    <div className='size-7 cursor-pointer' onClick={() => { copyText(item.site) }}>

                                                        <lord-icon
                                                            style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                                            src="https://cdn.lordicon.com/jectmwqf.json"
                                                            trigger="hover"
                                                        >
                                                        </lord-icon>
                                                    </div>
                                                </div>

                                            </td >
                                            <td className=' border border-white py-2 text-center'>
                                                <div className=' flex items-center justify-center'>
                                                    <span>{item.username}</span>
                                                    <div className='size-7 cursor-pointer' onClick={() => { copyText(item.username) }}>

                                                        <lord-icon
                                                            style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                                            src="https://cdn.lordicon.com/jectmwqf.json"
                                                            trigger="hover"
                                                        >
                                                        </lord-icon>
                                                    </div>
                                                </div>
                                            </td >
                                            <td className='  border border-white py-2 text-center'>
                                                <div className='flex justify-center items-center'>
                                                    <span>
                                                        {item.password}

                                                    </span>
                                                    <div className='size-7 cursor-pointer ' onClick={() => { copyText(item.password) }}>

                                                        <lord-icon
                                                            style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                                            src="https://cdn.lordicon.com/jectmwqf.json"
                                                            trigger="hover"
                                                        >
                                                        </lord-icon>
                                                    </div>
                                                </div>
                                            </td >
                                            <td className="justify-center py-2 border border-white text-center">

                                                <span className='cursor-pointer mx-2' onClick={() => { editPassword(item.id) }}>
                                                    <lord-icon
                                                        src="https://cdn.lordicon.com/exymduqj.json"
                                                        trigger="hover"
                                                        style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                                    >
                                                    </lord-icon>
                                                </span>

                                                <span className='cursor-pointer mx-2' onClick={() => { deletePassword(item.id) }}>
                                                    <lord-icon
                                                        src="https://cdn.lordicon.com/jzinekkv.json"
                                                        trigger="hover"
                                                        style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                                    >
                                                    </lord-icon>
                                                </span>
                                            </td>
                                        </tr>

                                    })}


                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

            </div >

        </>
    )
}

export default Manager
