import Rotas from "./src/rotas";
import { TemaProvider } from "./src/componentes/contexts/TemaContext";
export default function App() {
  return (
    <TemaProvider>
      <Rotas />
    </TemaProvider>

  );
}
// Importar o TemaProvider para colocar em volta da aplicação inteira.