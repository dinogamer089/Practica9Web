import Formulario from "./components/Formulario"
import ListadoPacientes from "./components/ListadoPacientes"
import { usePacienteStore } from "./store/store"


function App() {
  const pacienteActivo = usePacienteStore((state) => state.pacienteActivo)

  return (
    <>
      <div className="container mx-auto mt-20">
          <h1 className="font-black text-5xl text-center md:w-2/3 md:mx-auto">
            Seguimiento de Pacientes {''}
            <span className="text-indigo-700">Veterinaria</span>
          </h1>

          <div className="mt-12 md:flex">
              <Formulario key={pacienteActivo?.id ?? 'nuevo'} />
              <ListadoPacientes />
          </div>
      </div>
    </>
  )
}

export default App
