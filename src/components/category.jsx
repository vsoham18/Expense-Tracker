export default function Category({label,id,name,value,options,
  defaultOption,onChange,error}) {
  return (
    <div className="input-container">
     <label htmlFor="category">{label}</label>
     <select id={id} name={name} value={value} onChange={onChange } >
          
           {/* <option value="" hidden>select category</option>
           <option value="Grocery">Grocery</option>
           <option value="Clothes">Clothes</option>
           <option value="Bills">Bills</option>
           <option value="Education">Education</option>
           <option value="Medicine">Medicine</option> */}

         {defaultOption && ( 
        <option value="" hidden> {defaultOption} </option>
          )}

        {options.map((option, i) => (
          <option key={i} value={option}> {option} </option>
        ))}

     </select>

        <p className='error'>{error}</p>

   </div>
  )
}
