 "use client"
import React from 'react'

function Button() {
  return (
    <div>
        <button onClick={() => {
            alert("Button Clicked Sh!t")
        }}>
            Don't Click Me!
        </button>
    </div>
  )
}

export default Button