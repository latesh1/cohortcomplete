export const Input =({

   onClick,
   type,
   placeholder
}) =>{
    return <span onClick={onClick}
     className={`  p-8 text-4xl px-2 py-2 text-white cursor-pointer rounded-2xl }`}
      style={{
    backgroundColor:  "#8894ad"
  }}
     >
      <input type ={type} placeholder={placeholder} className="outline p-4  rounded-2xl" 
      style={{
          background:"#19406a"
      }}>

      </input>
    </span>
}