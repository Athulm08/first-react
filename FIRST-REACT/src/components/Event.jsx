import React from 'react'

const Event = () => {
    const handleClick = () => {
        console.log('Button was clicked!'); 
    
    }

    const fn1 = () => {
        console.log('enter');
    }
    const fn2 = () => {
        console.log('exit');
         }
         const handleSubmit = (e) => {
            e.preventDefault();
            console.log('Form submitted!');
         }
  return (
    <div>
        <button onClick={handleClick}>Click Me</button>
         <button onMouseEnter={fn1} onMouseLeave={fn2}>Alert  me</button>
         <button onClick={()=>
            alert('hello')
         }>Alert me</button>
         <form onSubmit={handleSubmit}>

            <input type="text" placeholder='enter username' onChange={(e)=>{
                console.log(e.target.value)
                
            }}/>
            <button type='submit'>Submit</button>
         </form>
        
    </div>
  )
}

export default Event