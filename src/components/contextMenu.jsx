import React from 'react'

export default function ContextMenu({position,setposition,expence,setexpense,rowid,expenseData,setexpenseData,setEditingRowId}) {
   if(!position.left) return 
  return (
    <div className="context-menu" style={{...position}}>

      {/*-------for edit----- */}
      <div onClick={()=>{
    setposition({})
    const {title,category,amount}=expence.find((obj)=>obj.id==rowid)
    setexpenseData({title,category,amount}) 
    setEditingRowId(rowid)  
        }}>
        Edit
      </div>

      {/*------for delete------*/}
      <div onClick={()=>{setposition({})
            setexpense((prevstate)=> prevstate.filter(expense=>expense.id!==rowid)) }   
       }>
        Delete
        </div>
    </div>
  )
}