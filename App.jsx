import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image, ScrollView } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

import Tela1 from "./telas/Tela1";
import Tela2 from "./telas/Tela2";
import Tela3 from "./telas/Tela3";
import Tela4 from "./telas/Tela4";
import Tela5 from "./telas/Tela5";

const Stack = createStackNavigator();

// Tela inicial (Home) com cards dos Pokémons
function Home({ navigation }) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Pokémons</Text>

      <TouchableOpacity
        style={[styles.card, { backgroundColor: "#48a3b0" }]}
        onPress={() => navigation.navigate("Tela1")}
      >
        <Image
          source={{ uri: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png" }}
          style={styles.image}
        />
        <Text style={styles.cardText}>Bulbasaur</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.card, { backgroundColor: "#6c436e" }]}
        onPress={() => navigation.navigate("Tela2")}
      >
        <Image
          source={{ uri: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/94.png" }}
          style={styles.image}
        />
        <Text style={styles.cardText}>Gengar</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.card, { backgroundColor: "#9b4e32" }]}
        onPress={() => navigation.navigate("Tela3")}
      >
        <Image
          source={{ uri: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png" }}
          style={styles.image}
        />
        <Text style={styles.cardText}>Charmander</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.card, { backgroundColor: "#b28b32" }]}
        onPress={() => navigation.navigate("Tela4")}
      >
        <Image
          source={{ uri: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png" }}
          style={styles.image}
        />
        <Text style={styles.cardText}>Pikachu</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.card, { backgroundColor: "#b53030" }]}
        onPress={() => navigation.navigate("Tela5")}
      >
        <Image
          source={{ uri: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/6.png" }}
          style={styles.image}
        />
        <Text style={styles.cardText}>Charizard</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// Configuração da navegação
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Tela1" component={Tela1} />
        <Stack.Screen name="Tela2" component={Tela2} />
        <Stack.Screen name="Tela3" component={Tela3} />
        <Stack.Screen name="Tela4" component={Tela4} />
        <Stack.Screen name="Tela5" component={Tela5} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// Estilos
const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: "center",
    backgroundColor: "#f0f0f0",
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 30,
  },
  card: {
    width: "100%",
    padding: 20,
    borderRadius: 12,
    marginVertical: 8,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "flex-start",
  },
  cardText: {
    fontSize: 20,
    color: "#fff",
    fontWeight: "bold",
    marginLeft: 15,
  },
  image: {
    width: 60,
    height: 60,
  },
});
