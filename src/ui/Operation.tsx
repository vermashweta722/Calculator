

const Operation = ({sign, setAllDigit}:any) => {
  return (
    <button onClick={()=>setAllDigit((curr:any)=>[...curr, sign])} className='px-5 active:bg-orange-700 w-[60px] py-4 m-1 bg-orange-500 text-white text-3xl rounded-md '>{sign}</button>
  )
}

export default Operation