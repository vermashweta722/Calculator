
const Number = ({num, setAllDigit} : any) => {

    let showNum = num==10 ? 0 : num==11 ? 'c' : num==12 ? <span>&lt;</span> : num;

  return (
    <button onClick={()=>setAllDigit((curr:any)=>[...curr, showNum])} className='px-6 py-3 active:bg-blue-700 bg-blue-400 text-white text-2xl font-bold rounded-md m-3'>
        {showNum}
    </button>
  )
}

export default Number