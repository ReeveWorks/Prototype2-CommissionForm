/* styles */
import './form.css'

/* functional component */
import { useEffect, useState } from 'react'

/* Modals */
import FormT from '../../modals/template/list/form_temp'

function Form() {

  return (
    <div className='form'>
      <div className='form--backdrop'></div>
      <div className='form--content'>
        <FormT />
      </div>
    </div>
  )
}

export default Form