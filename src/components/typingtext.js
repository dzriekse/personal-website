import React, { useEffect, useState } from 'react'
import './typingtext.css'

const TypingText = ({ text }) => {
  const [displayed, setDisplayed] = useState('')

  useEffect(() => {
    setDisplayed('')
    let i = 0
    const interval = setInterval(() => {
      i++
      setDisplayed(text.substring(0, i))
      if (i >= text.length) clearInterval(interval)
    }, 50) // typing speed
    return () => clearInterval(interval)
  }, [text])

  return <span className="typing-text">{displayed}<span className="cursor">|</span></span>
}

export default TypingText
