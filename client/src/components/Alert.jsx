import React from 'react'

function Alert({message,type}) {
    if(!message)
        return null;
  return (
    <p style={{color:type==="error" ? "red": "green",
        marginTop:"15px"
    }}>
        {message}
    </p>
  )
}

export default Alert
