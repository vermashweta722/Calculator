
import { useState } from 'react';
import Number from './ui/Number'
import Operation from './ui/Operation';

const App = () => {

    

    let [allDigit, setAllDigit] = useState<any[]>([]);

    let numArr = Array.from({length : 12});


    let ans = ()=>{
        let str = "";
        let dummyArr = [];
        let tempArr:any = [];
        for(let i = 0; i < allDigit.length; i++)
        {
            if(isNaN(allDigit[i])){
                if(str!=""){
                    dummyArr.push(str);
                }
                str="";
                tempArr.push(allDigit[i]);
                
            }else{
                // console.log("**********", allDigit[i])
                str += allDigit[i];
            }
            
            
        }
        if(str!=""){
            dummyArr.push(str);
        }
        
        let finaleAns = 0;
        for(let i = 0; i < tempArr.length; i++)
        {
            if(tempArr[i]=='+'){
                if(finaleAns != 0){
                    finaleAns = finaleAns + parseInt(dummyArr[i+1])
                }else{
                    finaleAns = parseInt(dummyArr[i]) + parseInt(dummyArr[i+1])
                }
            }
            if(tempArr[i]=='-'){
                if(finaleAns != 0){
                    finaleAns = finaleAns - parseInt(dummyArr[i+1])
                }else{

                    finaleAns = parseInt(dummyArr[i]) - parseInt(dummyArr[i+1])
                }
            }
            if(tempArr[i]=='x'){
                if(finaleAns != 0){
                    finaleAns = finaleAns * parseInt(dummyArr[i+1])
                }else{

                    finaleAns = parseInt(dummyArr[i]) * parseInt(dummyArr[i+1])
                }
            }
            if(tempArr[i]=='/'){
                if(finaleAns != 0){
                    finaleAns = finaleAns / parseInt(dummyArr[i+1])
                }else{

                    finaleAns = parseInt(dummyArr[i]) / parseInt(dummyArr[i+1])
                }
            }
        }

        // console.log(finaleAns)
        setAllDigit([finaleAns])

    }

  return (
    <div className='bg-[#145263] h-dvh w-100%'>
        <h1>Shweta</h1>
        <div className='mx-auto w-[450px] h-[480px] p-5 bg-gray-800 ring-5 ring-blue-500 rounded-xl relative top-20'>
            <div className='h-[100px] w-100%'>
                <input value={allDigit.join("")} type='text' placeholder='0' className='bg-white h-[70px] w-[408px] text-right px-3 border-none rounded-md text-[30px]'/>
            </div>
            <div className='w-100% flex'>
                <div className='flex flex-wrap w-[65%]'>
                {
                    numArr.map((_:any, index:number) : any=>{
                        return(
                            <Number setAllDigit={setAllDigit} key={index} num={index+1} />
                        )
                    })
                }

                
                
                </div>
                <div className='flex flex-wrap w-[35%] '>
                    <div className='pt-2'>
                        <Operation setAllDigit={setAllDigit} sign={'+'} />
                        <Operation setAllDigit={setAllDigit} sign={'-'} />
                        <Operation setAllDigit={setAllDigit} sign={<span>&#37;</span>} />
                        <Operation setAllDigit={setAllDigit} sign={'x'} />
                        <Operation setAllDigit={setAllDigit} sign={'.'} />
                        <Operation setAllDigit={setAllDigit} sign={'/'} />
                        <button onClick={ans} className='px-13 active:bg-orange-700 py-4 m-1 bg-orange-500 text-white text-3xl rounded-md '>=</button>
                    
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default App