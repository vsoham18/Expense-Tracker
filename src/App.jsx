import { useState } from 'react'
import './App.css'
import ExpenseForm from './components/ExpenseForm'
import ExpenceTable from './components/ExpenceTable.jsx'
import Data from './expenseData.js'
import { uselocalStorage } from './hooks/uselocalStorage.js'
function App() {
   const [expense,setexpense]=uselocalStorage('expense',Data)
   const [expenseData,setexpenseData]=useState({
            title:'',
            category:'',
            amount:''
           }) 
   const [editingRowId, setEditingRowId] = useState('')   
  //  const [localData, setLocalData] =uselocalStorage('expense',Data)

  return (
       <main>
      <h1>Track Your Expense</h1>
     
      <div className="expense-tracker">
       
         <ExpenseForm
          setexpense={setexpense}
          expenseData={expenseData} 
          setexpenseData={setexpenseData} 
          editingRowId={editingRowId} 
          setEditingRowId={setEditingRowId}/>

         <ExpenceTable 
         expence={expense} 
         setexpense={setexpense} 
         expenseData={expenseData} 
         setexpenseData={setexpenseData} 
         setEditingRowId={setEditingRowId}/>
           
      </div>
    </main>
  
  )
}

export default App
