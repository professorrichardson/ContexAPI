import { createContext, useState } from "react";

export const GlobalContext = createContext({})
// função responsavel por passar as informações para outros componenetes ou a provedor

// o children e a variavel valor fazer explicando apos a construção 

export function InfoProvider({children}){
    const valor = 150;
    const nome = "Richardson"
    const nomeDinamico = [nomed,setNomed] = useState("Richardson")
    return(
        <GlobalContext.Provider value={{
            valor,
            nome,
            nomed,
            setNomed
        }}>
            {children}
        </GlobalContext.Provider>
    )
}
// após a construção importar o provedor no arquivo principal App.js para que ele receba as informações e passe para os filhos