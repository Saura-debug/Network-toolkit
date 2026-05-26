import React from 'react'
import axios from "axios";
import { useState } from "react";


function Heros() {
   const [ip, setIp] = useState("");
  const [cidr, setCidr] = useState("");
  const [result,setresult] = useState(null);

  
  const handleCalculate = async () => {
    

    const response = await axios.post(
      `${import.meta.env.VITE_API_URL}/api/subnet/cal`,
      {
        ip,
        cidr: Number(cidr)
      }
    )
    console.log(response.data);
    setresult(response.data);
    
    ;
   

    

  };
  return (

  


<div className='flex flex-col md:flex-row bg-zinc-950
 text-white
p-4 gap-4 h-screen '>
    <div className='input h-[18rem] md:h-[40rem] flex flex-col justify-between  w-[20rem] md:w-1/4 bg-zinc-900
 border
 border-blue-500/30
 rounded-2xl
 m-5
 p-6'>
 
    <h1 className='text-center font-bold text-2xl md:text-3xl'>Enter Network Info</h1>
    <div className='md:pb-[4rem] pb-[0.7rem]'>
      <label form ="username" className="block mb-2 text-[1.1rem] md:text-2xl font-mono">IP Address</label>
<input id="username" value={ip}  onChange={(e) => setIp(e.target.value)} type="text" className="border rounded-sm p-2 w-3/4" />
    </div>
     <div className='md:pb-[4rem] mb-[1.4rem]'>
      <label form ="username" className="block mb-2 text-[1.1rem] md:text-2xl font-mono">CIDR OR /n</label>
<input id="username"  onChange={(e) => setCidr(e.target.value)} value={cidr} type="number" className="border rounded-sm p-2 w-3/4" />
    </div>
  

       <button onClick={handleCalculate} className='text-[0.9rem] text-center md:text-2xl font-mono w-6/10 border rounded-2xl p-2 bg-black h hover:bg-zinc-800  '>
      Find subnet
    </button>
   
   
    


  

 </div>
    <div className='output h-[24rem] md:h-[40rem] w-[20rem] md:w-3/4  bg-zinc-900
 border
 border-cyan-500/30
 rounded-2xl
 m-5
 p-6 '>
  <h1 className='font-bold text-center text-2xl md:text-4xl'>Network Analysis</h1>
  <div className
  ="grid grid-cols-[1fr_2fr] gap-4 font-mono pt-2.5 md:pt-[7rem] md:pl-[3rem] md:text-4xl  ">
     <div>Network address</div>
     
    <div>{result?.networkAddress || "192.168.1.0"}</div>

    <div>Subnet Mask</div>
    <div>{result?.subnetMask || "13.5.87.44"}</div>

    <div>First Host</div>
    <div>{result?.firstHost || "98.0.2.66"}</div>

    <div>Last Host</div>
    <div>{result?.lastHost || "88.90.44.11"}</div>

    <div>Broadcast Address</div>
    <div>{result?.broadcastAddress || "83.8.0.2"}</div>

    <div className='mb-[1.3rem]'>Hosts</div>
    <div>{result?.totalHosts || "8"}</div>

    

</div>
 </div>
</div>
  )
}

export default Heros;