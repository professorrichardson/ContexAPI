import Rotas from "./src/rotas";
import { InfoProvider } from "./src/componentes/contexts/GlobalContext";
export default function App() {
  return (
    <InfoProvider>
      <Rotas />
    </InfoProvider>

  );
}
// Importar o InfoProvider para colocar em volta da aplicação inteira.