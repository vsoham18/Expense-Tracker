import { useEffect, useState } from "react"

export function uselocalStorage(key, initialValue) {
  const[data,setData]=useState(initialValue)
    
    useEffect(()=>{ 
       const initialData=JSON.parse(localStorage.getItem('key'))
    if(initialData){
      setData(initialData)
    }
    else{
      localStorage.setItem('key',JSON.stringify(initialValue)) 
    }
  },[])
  
    const updatelocalStorage = (newData)=>{
           if (typeof newData === 'function') {
      localStorage.setItem('key', JSON.stringify(newData(data)))
    } else {
      localStorage.setItem('key', JSON.stringify(newData))
    }
    setData(newData)
    }
  return [data,updatelocalStorage]
}