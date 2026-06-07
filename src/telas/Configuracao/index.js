import { Text, View, Switch } from 'react-native';
//mudar aqui pois mudamos o nome para estilos 
import { estilos } from './estilos';
import { useState,useContext } from 'react';
// importar o TemaProvider e useContex acima
import { TemaContext, TemaProvider } from '../../componentes/contexts/TemaContext';

export default function Configuracao({ navigation }) {
  //pegar os dados do contex
  const {temaAtual,setTemaAtual,temaEscolhido} = useContext(TemaContext);

// após ajustar o estilo faça isso
const estilo = estilos(temaEscolhido);

  return (
    <View style={estilo.container}>
      <Text style={estilo.titulo}>Configuração</Text>

      <View style={estilo.inputArea}>
        {/* trocar para ver se esta ok a logica */}
      <Text style={estilo.subtitulo}>Tema: {temaAtual}</Text>
      <Switch
      //fazer as verificações e usar o ternario
        onValueChange={() => 
          temaAtual ==='escuro'?
          setTemaAtual('claro'):
          setTemaAtual('escuro')
        }
        value={temaAtual === 'escuro' ? true : false}
      />
      </View>
    </View>
  );
}