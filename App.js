// importa os modulos necessarios do react e react-native

import { StyleSheet, Text, View } from "react-native";

//define componente principal da aplicação "APP"
//a palavra reservada "export default" o torna disponivel para ser usado em outras partes da aplicação
export default function App() {
  //O componente retorna uma estrutura de UI (interface do usuario) em JSX
  return (
    // 'VIew é um container flexivel, equivalente a uma <div>
    <View style={styles.container}>
      {/* 'Text é um componente para utilização de texto */}
      <Text>Meu primeiro App</Text>
      {/* Outro componente de texto */}
      <Text>Bem-Vindo ao React-Native!</Text>
    </View>
  );
}

// croa um objeto de estilos usando api 'StyleSheet'
//isso otimiza o desempenho e organiza os estilos
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1E93AB",
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#DCDCDC",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 18,
    color: "#d9d9d9",
  },
});
