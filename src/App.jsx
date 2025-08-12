import { useState, useEffect } from 'react'
import trabajosData from './data/rutinas';
import { Row, ImagenSeleccionada } from './styled';
import './App.css'

function App() {
  const [trabajoActual, setTrabajoActual] = useState(0);

  const [ejercicioActual, setEjercicioActual]=useState(0);

  const trabajo = trabajosData [trabajoActual];

  const [contador, setContador]=useState(5);

  const [crono,setCrono]=useState(0)

  useEffect(()=>{

    if(!crono) return;

      const temporizador=setTimeout(()=>{

        if(contador>0) setContador((prev)=>prev-1)

          else {
            if(ejercicioActual<trabajo.rutina.length-1){

              setEjercicioActual((prev)=>prev+1);

              setContador(5);
            }

            else{
              // Reinicia desde el primer ejercicio
              setEjercicioActual(0);

              setContador(5);

            }


          }

      },1000);
    
   },[contador,crono,trabajoActual,ejercicioActual]);


   //Función para navegar al trabajo siguiente

   const siguienteTrabajo=()=>{

    setTrabajoActual((prev)=>(prev+1) % trabajosData.length); // % rotación circular

    setEjercicioActual(0);

    setContador(5);

    setCrono(false);

   }


   const anteriorTrabajo=()=>{

    setTrabajoActual((prev)=>(prev-1 + trabajosData.length) % trabajosData.length);

    setEjercicioActual(0);

    setContador(5);

    setCrono(false);

   }


  return (
    <div>
      <h1>{trabajo.titulo}</h1>

      <button onClick={anteriorTrabajo}>Anterior</button>


       &nbsp; &nbsp;
      <button onClick={()=>setCrono(true)} disabled={crono}>Iniciar rutina</button>

      {/*<button onClick={()=>setCrono(false)}>Stop</button>*/}

      &nbsp; &nbsp;
      <button onClick={()=>setCrono(!crono)}>{crono ? "Pause" : "Continuar"}</button>

      &nbsp; &nbsp;
      <button onClick={siguienteTrabajo}>Siguiente</button>

      <h2>tiempo: {contador} segundos</h2>

      <Row>
        {trabajo.rutina.map((ejercicio, indice) => (
           <img
            key={indice}
            src={ejercicio.img}
            alt={ejercicio.ejercicio}
            onClick={() => setEjercicioActual(indice)}
          />
       ))}
      </Row>

      <ImagenSeleccionada>

        <img src ={trabajo.rutina[ejercicioActual].img} alt='Primera imagen'></img>

          <div className="info-descripcion">
            <h3>{trabajo.rutina[ejercicioActual].ejercicio}</h3>
            <p>Repeticiones:{trabajo.rutina[ejercicioActual].reps}</p>
          </div>
        
       </ImagenSeleccionada>
       
    </div>
  )
}

export default App
