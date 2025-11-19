import Agenda from "../../Componentes/Agenda";
import Carrossel from "../../Componentes/Carrossel/Carrossel";
import Navbar from "../../Componentes/Navbar";
import Parceiros from "../../Componentes/Parceiros";
import PontosRecompensas from "../../Componentes/PontosRecompensas";
import Rodape from "../../Componentes/Rodape";
import SobreNos from "../../Componentes/SobreNos";
function Home(){
    return(
<>
  <Navbar/>
  <Carrossel/>
  <Agenda/>
  <Parceiros/>
  <PontosRecompensas/>
  <SobreNos/>
  <Rodape/>

</>
    )
    
}
export default Home;
