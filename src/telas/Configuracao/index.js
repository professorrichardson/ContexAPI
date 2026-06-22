import { useContext, useState } from "react";
import { Text, View, Switch } from 'react-native';
//arrumou de estilo para estilos
import { estilos } from './estilos';
// importar o context
import { TemaContext } from "../../context/TemaContext";



export default function Configuracao({ navigation }) {
  const {temaAtual,setTemaAtual,temaEscolhido} =useContext(TemaContext);

    const estilo = estilos(temaEscolhido);

  return (
    <View style={estilo.container}>
      <Text style={estilo.titulo}>Configuração</Text>

      <View style={estilo.inputArea}>
      <Text style={estilo.subtitulo}>Tema: {temaAtual}</Text>
      <Switch
        onValueChange={() => 
         temaAtual === 'escuro'?
         setTemaAtual('claro') :
         setTemaAtual('escuro')
        }
        value={temaAtual === 'escuro'? true : false}
      />
      </View>
    </View>
  );
}