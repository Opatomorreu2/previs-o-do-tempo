import React from 'react'

export default function Button({texto, buscarDadosMeteorologicos}) {
  return (
    <div>
     <button onClick={()=> buscarDadosMeteorologicos}>
        {texto}</button> 
    </div>
  )
}
