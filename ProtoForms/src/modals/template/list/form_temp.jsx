/* styles */
import './form_temp.css'

/* functional component */
import { useEffect, useState } from 'react'

function FormT() {

  return (
    <div className='formT'>
      <div className='formT--banner' style={{ backgroundImage: "url('https://images.hdqwalls.com/wallpapers/anime-girl-headphones-looking-away-4k-ls.jpg')" }}>
        <div className='formT--banner-content txt-unSel'>
          Chibi Commission Form with a very long title that will overflow the container and be truncated with an ellipsis at the end.
        </div>
      </div>
      <form className='formT--content'>
        <label for="fname" className='txt-unSel'>How do you want to be addressed as?</label>
        <input type="text" id="fname" name="fname"></input>
        
        <br className='txt-unSel'></br>
        
        <label for="email" className='txt-unSel'>How would you like to be contacted?</label>
        <div className='formT--radioDiv txt-unSel' name="radioDev">
          <input type="radio" id="op1" name="radioDev"></input>
          <label For="op1">Email</label>

          <input type="radio" id="op2" name="radioDev"></input>
          <label For="op2">Facebook</label>

          <input type="radio" id="op3" name="radioDev"></input>
          <label For="op3">Discord</label>
        </div>
        <input type="email" id="email" name="email"></input>
      </form>
    </div>
  )
}

      export default FormT
