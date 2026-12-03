//styles
import './body.css'

//pages
import Home from '../../pages/home/home.jsx'
import Form from '../../pages/form/form.jsx'

//components    
import clerkImage from '../../assets/clerk_temp.png'

//functional component
import { useState } from 'react'


function body() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='body'>
        <div className='clerk-img'>
          <img src={clerkImage} alt='clerk' />
        </div>
        
        {/* <Home /> */}
        {/* <Form /> */}
      </div>
    </>
  )
}

export default body