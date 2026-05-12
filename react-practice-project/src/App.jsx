import { useState } from "react"


function App() {
 
 const[count,setCount] = useState(15);

//   function plusBtn(){
//   setCount(count+1);
//  }

 const plusBtn = ()=>{
  setCount(prevcount=>prevcount+1);
  setCount(prevcount=>prevcount+1);
  setCount(prevcount=>prevcount+1); //to add more-just one click
 }

 const minusBtn = ()=>{
  setCount(count-1);
 }


  return (
    <>
     

  
  <div className="h-screen flex flex-col justify-center items-center">


 <div className="w-[400px] h-[250px] rounded-xl border-1 border-amber-500 flex gap-4 justify-center items-center">


  <button onClick={plusBtn} className="w-[100px] h-[50px] bg-green-500 rounded-md text-white">Plus</button>
  <button onClick={minusBtn} className="w-[100px] h-[50px] bg-red-500 rounded-md text-white">Minus</button>

   <div className="bg-gray-200 h-[50px] w-[100px] rounded-md text-red-500 flex justify-center items-center font-bold text-2xl">{count}</div>

   </div>
   


  </div>



    </>
  )
}

export default App
