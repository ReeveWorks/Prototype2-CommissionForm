//styles
import './body.css'

//pages
import Home from '../../pages/home/home.jsx'
import Form from '../../pages/form/form.jsx'

//components    
import clerkImage from '../../assets/clerk_temp.png'

//functional component
import { useState, useEffect } from 'react'


function body() {

  return (
    <>
      <div className='body'>
        <div className='body--backdrop'></div>
        
        <div className={`clerk-img`}>
          <img src={clerkImage} alt='clerk' />
        </div>
        
        {/* <Home /> */}
        <Form />
      </div>
    </>
  )
}

export default body