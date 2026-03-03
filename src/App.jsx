import { useEffect, useState } from "react"

const App = () => {

  const [divisas, setDivisas] = useState([])
  const [seleccion, setSeleccion] = useState('')
  const [divisaDefinitiva, setDivisaDefinitiva] = useState(null)
  const[valorImput, setValorImput] = useState('')
  const [operacion, setOperacion] = useState('')

  
  useEffect(() => {
    consultar()
    console.log(divisas)
  },[])

  const consultar = async () => {
    let url =  "https://co.dolarapi.com/v1/cotizaciones"
    const resultado = await fetch (url)
    const data = await resultado.json()
    console.log(data)
    setDivisas(data)

  } 

  const cambioDivisa = (idDivisa) =>{
    console.log("divisa seleccionada",idDivisa)
    setSeleccion(idDivisa)
    setDivisaDefinitiva(buscarDivisa(idDivisa))
    console.log("divisa encontrada", divisaDefinitiva)
  }

  const buscarDivisa = (idDivisa) => {
  let divisaEncontrada = divisas.find(d => d.moneda === idDivisa)
  return divisaEncontrada
  }

  const calcularConversion = () => {
    if (!valorInput || !divisaDefinitiva) return 0
    return (valorInput / divisaDefinitiva.ultimoCierre).toFixed(2)
  }
 
  const calcularOperacion = () => {
    const resultadoConversion = calcularConversion()
    setOperacion(resultadoConversion)
    
  }
  return (
    <>
      <div className="contenedor">
        <h1>Convertir desde COP</h1>
        <input type="number" id="valor" placeholder="Cantidad en pesos (COP)"  min="0"/>
        
        <select id="opcionesDivisas" 
        onChange={(evento) => cambioDivisa(evento.target.value)}>
            <option value="">Selecciona la divisa</option>
            { divisas &&
              divisas.map(divisa => (
                <option value={divisa.moneda}>{divisa.nombre}</option>
              ))
              }
            
        </select>

        <button onClick={calcularOperacion}>Convertir</button>
         <p id="resultado">
          {operacion}</p>
        {divisaDefinitiva?.ultimoCierre} 
    </div>
    </>
  )
}

export default App