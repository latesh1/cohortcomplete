export const Button =({
   disabled,
   children,
   onClick,
   variant
}) =>{
    return <span onClick={onClick}
     className={`rounded-2xl text-4xl px-32 py-8 text-white cursor-pointer }`}
      style={{
    backgroundColor: disabled ? "#8894ad" : "#36c6c0"
  }}
     >
      {children}
    </span>
}