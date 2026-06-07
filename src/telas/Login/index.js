import { useState } from "react";
import { Text, View, TextInput, TouchableOpacity, StatusBar } from 'react-native';
import { estilo } from './estilos';
//para os testes
import { useContext } from "react";
import { GlobalContext } from "../../componentes/contexts/GlobalContext";

export default function Login({ navigation }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  // pegar a variavel só para teste
  const {valor,nomed,setNomed}= useContext(GlobalContext);

  return (
    <View style={estilo.container}>
      <StatusBar />             
                  {/*Colocar aqui o valor */}
      <Text style={estilo.titulo}>Login = {valor}</Text>

      <View style={estilo.inputArea}>
        <TextInput
          style={estilo.input}
          placeholder="Email"
          placeholderTextColor="#999"
          autoCapitalize="none"
          value={nomed}
          onChangeText={setNomed}
        />
        <TextInput
          style={estilo.input}
          placeholder="Senha"
          placeholderTextColor="#999"
          autoCapitalize="none"
          value={senha}
          onChangeText={setSenha}
        />
      </View>

      <TouchableOpacity
        style={estilo.botao}
        onPress={() => navigation.navigate('Principal')}
      >
        <Text style={estilo.botaoTexto}>Entrar</Text>
      </TouchableOpacity>
    </View>
  );
}