import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, StyleSheet, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import PokemonCard from "../components/PokemonCard";
import type { Pokemon } from "../types/pokemon";
import { colorsByType } from "../types/pokemon";

export default function Search() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSearch() {
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    setPokemon(null);

    try {
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${query.toLowerCase()}`);
      if (!res.ok) throw new Error("Not found");
      const details = await res.json();

      const pokemonData: Pokemon = {
        name: details.name,
        height: Number(details.height),
        weight: Number(details.weight),
        image: details.sprites.other.home.front_default,
        image_back: details.sprites.front_default,
        hp: Number(details.stats[0].base_stat),
        attack: Number(details.stats[1].base_stat),
        defense: Number(details.stats[2].base_stat),
        special_attack: Number(details.stats[3].base_stat),
        special_defense: Number(details.stats[4].base_stat),
        speed: Number(details.stats[5].base_stat),
        types: details.types,
      };

      setPokemon(pokemonData);
    } catch (e) {
      setError("No Pokémon found with that name");
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Search Pokémon</Text>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.input}
          placeholder="Enter Pokémon name..."
          placeholderTextColor="#888"
          value={query}
          onChangeText={setQuery}
          autoCapitalize="none"
          onSubmitEditing={handleSearch}
        />
        <TouchableOpacity style={styles.button} onPress={handleSearch}>
          <Text style={styles.buttonText}>Search</Text>
        </TouchableOpacity>
      </View>

      {loading && <ActivityIndicator size="large" color="#6390F0" style={{ marginTop: 20 }} />}

      {error && !loading && <Text style={styles.error}>{error}</Text>}

      {pokemon && (
        <PokemonCard
          pokemon={pokemon}
          onPress={() =>
            router.push(
              `/details?title=${encodeURIComponent(pokemon.name)}&imageUrl=${encodeURIComponent(
                pokemon.image
              )}&type=${encodeURIComponent(pokemon.types[0].type.name)}&bgColor=${encodeURIComponent(
                colorsByType[pokemon.types[0].type.name]
              )}`
            )
          }
        />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  header: {
    textAlign: "center",
    fontSize: 26,
    fontWeight: "bold",
    color: "#C22E28",
    marginBottom: 20,
  },
  searchContainer: {
    flexDirection: "row",
    marginBottom: 20,
    alignItems: "center",
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 10,
    color: "#333",
  },
  button: {
    marginLeft: 10,
    backgroundColor: "#6390F0",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  error: {
    textAlign: "center",
    color: "red",
    marginTop: 20,
  },
});
