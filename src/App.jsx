import React,{ useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Clima from './clima'


function App() {//parte lógica
  const [cityName, setCityName] = useState('')
  const [weather, setWeather] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  async function buscarDadosMeteorologicos() {
    console.log("Socorro")
    if (!cityName.trim()) {
      setError('por favor, informe um nome valido!')
      setWeather(null)
    }
    setLoading(true)
    setError(null)
    setWeather(null)
    console.log(cityName)
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=6fa075125c2a4a329ff707c1f429ddf0&units=metric&lang=pt`
      );

      if (!response.ok) {
        if (response.status === 404) {
          setError("Cidade não encontrada")
        } else {
          setError('Erro ao buscar o clima, tente novamente mais tarde ')
        }
      }
      
      const data = await response.json()
      setWeather({
        name: data.name,
        temperature: data.main.temp,
        description: data.weather[0].description,
        icon: `http://openweathermap.org/img/wn/${data.weather[0].icon}.png`
      })
      
      console.log("CAi aqui")
console.log(weather)

    } catch (error){
      console.log("CAi no erro", error)
setError(error.message || 'Erro desconhecido')
    }finally{
      setLoading(false)
    }
   }

  return (
   <div className="min-h-screen bg-gradient-to-b  from-blue-500 to-blue-900 flex flex-col items-center 
   justfy-start p-6 transition-colors duration-700">
    <h1 className="text-3xl font-bold text-blue-700 mb-6">🌞 previsão do tempo</h1>
    <div className = "bg-white shadow-lg rounded-xl p-6 w-full max-w-md space-y-4">
      <input type="text"
      className="w-full p-3 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
      placeholder="informe uma cidade" 
      onChange={(evento) => setCityName(evento.target.value)}/>
      <button
      className="w-full bg-blue-600 p-3 hover:bg-blue-950 text-white font-semibold px-4 rounded-lg transition duration-300"
      
      onClick={buscarDadosMeteorologicos}> pesquisar cidade</button>
      </div>
{
  weather && (
    <div>
      <Clima clima={weather}></Clima>
    </div>
  )
}

{error && <p className="text-red-500 text-center">{error}</p>}
{loading && <p className="text-blue-950 text-center">{error}</p>}
   </div>



   
  )

}

export default App

