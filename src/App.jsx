import { useEffect } from 'react'

const App = () => {
  const [divisas, setDivisas]= useEffect([])
  


  useEffect( () => {
    consultar()
    alert("se muestra al reademir o al camboiar el valor de divisas")
    console.log(divisas)

  },[])
  

  const consultar = async () =>{
    let url = "https://co.dolarapi.com/v1/cotizaciones"
    const resultado = await fetch(url)
    setDivisas (resultado.json)
  }
  
  return (
    
  <div className="contenedor">
        <h1>Convertir desde COP</h1>
        <input type="number" id="valor" placeholder="Cantidad en pesos (COP)"/>
        
        <select id="opcionesDivisas">
            <option value="">Cargando divisas...</option>
        </select>

        <button>Convertir</button>
        <p id="resultado"></p>
    </div>
  )
}

export default App
