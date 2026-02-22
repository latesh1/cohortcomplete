// import { useState } from 'react'
import './App.css'
import { Otp } from './components/Otp'

function App() {
  return (
    <div className='h-screen' style={{ backgroundColor: "#002b5b" }}>
      <Otp number={6} />
    </div>
  )
}

export default App

  {/* flex */}
     {/* <div style={{display:"flex",justifyContent:"space-between"}}> */}
     {/* /* <div className='flex justify-between'>
      <div>child1</div>
       <div>child2</div>
        <div>child3</div>
     </div> */ }
   
     {/* grid */}
      {/* <div className='grid grid-cols-12'>
      <div className="bg-red-200 col-span-4">child1</div>
       <div className="bg-yellow-500 col-span-6">child2</div>
        <div className='bg-purple-300 col-span-2'>child3</div>
     </div> */}
     {/* breakpoint 
     mobile first unprefixed one is bg-red-300
     prefixed one is sm: bg-blue-300 
     pefixed one take utility at that breakpoint and above 
     while unprefixed one is default
        */}
     {/* <div className='sm:bg-blue-300 bg-red-300'>hi there</div> */}
     {/* <div className='xl:bg-yellow-500 md:bg-green-300 sm:bg-blue-300 bg-red-300'>hi there</div> */}
     {/* demo */}
     {/* <div className='grid grid-cols-12 '>
      <div className='col-span-12 sm:col-span-5 bg-red-300'>hi </div>
      <div className='col-span-12 sm:col-span-5 bg-green-300'>hi </div>
      <div className='col-span-12 sm:col-span-2 bg-blue-300'>hi </div>
      </div>    */}
      {/* we can override in taileind css using congif file ehere we specify or assign value 500 to blue then even when we type bg-red-500 its show blue */}
    {/* fonts and borders */}
    {/* <div className='grid grid-cols-12 '>
      <div className='col-span-12 sm:col-span-5 bg-red-300 text-4xl rounded-full' >hi </div>
      <div className='col-span-12 sm:col-span-5 bg-green-300'>hi </div>
      <div className='col-span-12 sm:col-span-2 bg-blue-300'>hi </div>
      </div>    */}
      {/* project */}
      {/* overide color - blue = #8894ad #19406a #002b5b 200 500 700 #36c6c0  green 400*/}
