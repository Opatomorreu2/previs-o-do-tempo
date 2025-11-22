import React from 'react'

export default function Clima({clima}) {
  return (
    <div className="text-center bg-blue-200 p-6 rounded-xl shadow-md mt-5">
      <h2 className= 'text-2x1 font-bold text-blue-900'>{clima.name}</h2>
      <p
      className="text-4xl font-semibold text text-gray-700 mb-1">{Math.round(clima.temperature)}c</p>
      <p
      className="text-lg text-gray-600 capitalize mb-3"
      >{clima.description}</p>
      <img className="mx-auto w-20 h-20" src={clima.icon} alt="" />
    </div>
  )
}
