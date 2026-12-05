/* styles */
import './footer.css'

/* functional component */
import { useEffect, useState } from 'react'

function Footer() {
  const [isAtTop, setIsAtTop] = useState(true)
  // const [isAtBottom, setIsAtBottom] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsAtTop(window.scrollY === 0)
      // setIsAtBottom(
      //   window.scrollY > 0 &&
      //     window.innerHeight + window.scrollY >=
      //       document.documentElement.scrollHeight - 1,
      // )
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  function footerContent() {
    return (
      <div>
        ©2026 ProtoForm v0.2 | This is a prototype. All rights reserved.
      </div>
    );
  }

  return (
    <>
      <div className={`footer ${isAtTop ? 'footer--visible' : 'footer--hidden'}`}>
        {footerContent()}
      </div>

      <div className={`footer footer--bottom`}>
        {footerContent()}
      </div>
    </>
  )
}

export default Footer