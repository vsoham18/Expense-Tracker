import { useState } from 'react'
import Input from './Input'
import Category from './category'

export default function ExpenseForm({setexpense,expenseData,setexpenseData,editingRowId,setEditingRowId}) {
  
       const [error,seterror]=useState({})
        
     const validconfig={
          title:[
            { required: true, message: 'Please enter title' },
            { minLength: 3, message: 'Title should be at least 3 characters long' },
          ],
          category:[
            { required: true, message: 'Please select a category' }
          ],
          amount:[
            {  required: true, message: 'Please enter an amount' },
            {  pattern:/^[1-9]\d*(\.\d+)?$/,message:'Please enter a valid number'}
          ]
       }

     const handleinput=(formData)=>{ 

        const errorData={}
        Object.entries(formData).forEach(([key,value])=>{
          validconfig[key].some((rule)=>{
              if(rule.required && !value){ 
                errorData[key]=rule.message
                return true
              }
              if(value.length<rule.minLength){
                errorData[key]=rule.message
              }
              if(rule.pattern && !rule.pattern.test(value)) {
                errorData[key]=rule.message
              }
          })
        })
        seterror(errorData)
         return errorData
     }

     const handlesubmit=(e)=>{
       e.preventDefault()
    
      const errorData= handleinput(expenseData)
      if((Object.values(errorData).length)){
        return 
      }
      if(editingRowId){
        setexpense((prevState)=>
          prevState.map((prevExpense)=>{
            if(prevExpense.id===editingRowId){
                return {...expenseData,id:editingRowId}
            }
            return prevExpense
          })
        )
        setexpenseData({
          title:'',
          category:'',
          amount:''
        })
        setEditingRowId('')
        return 
      }
         setexpense((prevState)=>([...prevState,{...expenseData,id:crypto.randomUUID()}]))
        setexpenseData({
          title:'',
          category:'',
          amount:''
        })
       }

         const handleChange = (e) => {
    const { name, value } = e.target 
    setexpenseData((prevState) => ({
      ...prevState,
      [name]: value,
    }))
    seterror({})
  }
      
  return (
    <>
    <form className="expense-form" onSubmit={handlesubmit}>
          <Input 
          label={'Title'}
          id={"title"} 
          name={'title'} 
          value={expenseData.title}  
          error={error.title} 
          onChange={handleChange}/>

          <Category 
          label={'Category'} 
          id={"category"} 
          name={'category'} 
          value={expenseData.category}
          options={['Grocery', 'Clothes', 'Bills', 'Education', 'Medicine']}
          defaultOption="Select Category"
          error={error.category}
          onChange={handleChange}
          />
            
          <Input 
          label={'Amount'} 
          id={"amount"} 
          name={'amount'} 
          value={expenseData.amount} 
          error={error.amount} 
          onChange={handleChange}/>
          
          <button className="add-btn">
            {editingRowId ? 'save' : 'Add' }</button>
        </form>
    </>
  )
}
