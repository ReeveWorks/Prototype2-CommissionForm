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
  const [position, setPosition] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setPosition(window.scrollY+position);
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])


  return (
    <>
      <div className='body'>
        <div className={`clerk-img`} style={{ transform: `translateY(${position}px)` }}>
          <img src={clerkImage} alt='clerk' />
        </div>
        {/* <div className={`clerk-img`}>
          <img src={clerkImage} alt='clerk' />
        </div> */}
        
        <Home />
        {/* <Form /> */}
      </div>
    </>
  )
}

export default body