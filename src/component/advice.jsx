import React,{useEffect, useState} from 'react'
import axios from 'axios';
const Advice = () => {
    const [result,setResult]=useState({});
    const getResult= async ()=>{
        const {data}= await axios.get('https://api.adviceslip.com/advice');
        setResult(data);
    }
  return (
    <div className='h-[300px] w-[600px] flex justify-center flex-col items-center bg-white  space-between rounded-xl shadow-black-900'>
        <div className='mb-[50px] font-bold p-[5px] hover:underline hover:text-shadow-lg ' >
            <h1>ADVICE FOR TO DAY</h1>
        </div>
        <div >
            {result?.slip?.advice}
        </div>
        
        <button
        onClick={()=>getResult()}
        className=' border mt-[90px] p-1 rounded hover:bg-[#FFD700] hover:shadow-xl cursor-pointer'
        >
           generate
        </button>
        
    </div>
  )
}

export default Advice
