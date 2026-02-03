import React, { useState } from 'react'

const Form = () => {
    const[fullName,setfullName] = useState({
        fName : "",
        lName : ""
    });
    
    const[submit, setSubmit] = useState(null);



function handleChange(e){
    const {name,value} = e.target;

    setfullName((prevVal)=>{
        return{
            ...prevVal,
            [name] : value
        };
    })

}

function handleSubmit(e){
    e.preventDefault();
    setSubmit(fullName)

}

  return (
    <div>
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="fName">First Name : </label>
            <input onChange={handleChange} type="text" name='fName' value={fullName.fName}/>
            </div>
            <div>
                <label htmlFor="lName">Last Name : </label>
            <input onChange={handleChange} type="text" name='lName' value={fullName.lName} />
            </div>
            
            <button type='submit'>Submit</button>
        </form>

       {submit && (
        <h1>
          Full name is: {submit.fName} {submit.lName}
        </h1>
      )}
    </div>
  )
}

export default Form
