import React, { useState } from 'react'

export function usefilter(datalist,callback) {
    const [query,setquery]=useState('')
    const filterdata=datalist.filter((obj)=> callback(obj).toLowerCase().includes(query))
  return [filterdata,setquery]
}
