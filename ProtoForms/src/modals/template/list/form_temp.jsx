/* styles */
import './form_temp.css'

/* functional component */
import { useEffect, useState } from 'react'

function FormT() {

  return (
    <div className='formT'>
      <div className='formT--banner' style={{ backgroundImage: "url('https://images.hdqwalls.com/wallpapers/anime-girl-headphones-looking-away-4k-ls.jpg')" }}>
        <div className='formT--banner-content'>
          Chibi Commission Form with a very long title that will overflow the container and be truncated with an ellipsis at the end.
        </div>
      </div>
      <form className='formT--content'>
        <label for="fname">How do you want to be addressed as?</label>
        <input type="text" id="fname" name="fname"></input>
        <label for="email">Please provide your email address:</label>
        <input type="email" id="email" name="email"></input>
      </form>
    </div>
  )
}

      export default FormT
