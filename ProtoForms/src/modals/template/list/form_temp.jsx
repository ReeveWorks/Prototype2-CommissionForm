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
        <label for="fname" className='txt-unSel formT--content-label'>How do you want to be addressed as?</label>
        <input type="text" id="fname" name="fname"></input>
        
        <br className='txt-unSel'></br>
        <br className='txt-unSel'></br>
        
        <label for="email" className='txt-unSel formT--content-label'>How would you like to be contacted?</label>
        <div className='formT--radioDiv txt-unSel' name="radioDev">
          <input type="radio" id="op1" name="radioDev"></input>
          <label For="op1" className='txt-unSel formT--content-label'>Email</label>

          <input type="radio" id="op2" name="radioDev"></input>
          <label For="op2" className='txt-unSel formT--content-label'>Facebook</label>

          <input type="radio" id="op3" name="radioDev"></input>
          <label For="op3" className='txt-unSel formT--content-label'>Discord</label>
        </div>
        <input type="email" id="email" name="email"></input>
        
        <br className='txt-unSel'></br>
        <br className='txt-unSel'></br>
        
        <label for="noItems" className='txt-unSel formT--content-label'>How many Chibi icons you want?</label>
        <label for="noItems" className='txt-unSel formT--content-note'>Please select from 1 to 5</label>
        <input type="number" id="noItems" name="noItems" min="1" max="5"></input>

        <br className='txt-unSel'></br>
        <br className='txt-unSel'></br>
        
        <label for="noItems" className='txt-unSel formT--content-label'>Choose art style?</label>
        <div className='formT--radioDiv txt-unSel' name="radioDev1">
          <input type="radio" id="op01" name="radioDev1"></input>
          <label For="op01" className='txt-unSel formT--content-label'>Email</label>

          <input type="radio" id="op02" name="radioDev1"></input>
          <label For="op02" className='txt-unSel formT--content-label'>Facebook</label>

          <input type="radio" id="op03" name="radioDev1"></input>
          <label For="op03" className='txt-unSel formT--content-label'>Discord</label>
        </div>
                
      </form>
    </div>
  )
}

      export default FormT
