import { useEffect, useState } from "react";
import { ScrollView, Text, View, StyleSheet, TextInput, TouchableOpacity, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import PokemonCard from "../components/PokemonCard";
import type { Pokemon } from "../types/pokemon";
import { colorsByType } from "../types/pokemon";

export default function Index() {
  const router = useRouter();
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [query, setQuery] = useState("");
  const [searchResult, setSearchResult] = useState<Pokemon | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchPokemons();
  }, []);

  // 🔹 Fetch list of Pokémons (initial view)
  async function fetchPokemons() {
    try {
      const response = await fetch("https://pokeapi.co/api/v2/pokemon/?limit=20");
      const data = await response.json();

      const detailedPokemonInfo = await Promise.all(
        data.results.map(async (pokemon: any) => {
          const res = await fetch(pokemon.url);
          const details = await res.json();
          return {
            name: pokemon.name,
            image: details.sprites.other.home.front_default,
            image_back: details.sprites.front_default,
            types: details.types,
            height: Number(details.height),
            weight: Number(details.weight),
            hp: Number(details.stats[0].base_stat),
            attack: Number(details.stats[1].base_stat),
            defense: Number(details.stats[2].base_stat),
            special_attack: Number(details.stats[3].base_stat),
            special_defense: Number(details.stats[4].base_stat),
            speed: Number(details.stats[5].base_stat),
          } as Pokemon;
        })
      );

      setPokemons(detailedPokemonInfo);
    } catch (e) {
      console.log("Error fetching Pokémon list:", e);
    }
  }

  // 🔹 Handle search
  async function handleSearch() {
    if (!query.trim()) {
      setIsSearching(false);
      setSearchResult(null);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${query.toLowerCase()}`);
      if (!res.ok) throw new Error("Not found");

      const details = await res.json();
      const pokemonData: Pokemon = {
        name: details.name,
        image: details.sprites.other.home.front_default,
        image_back: details.sprites.front_default,
        types: details.types,
        height: Number(details.height),
        weight: Number(details.weight),
        hp: Number(details.stats[0].base_stat),
        attack: Number(details.stats[1].base_stat),
        defense: Number(details.stats[2].base_stat),
        special_attack: Number(details.stats[3].base_stat),
        special_defense: Number(details.stats[4].base_stat),
        speed: Number(details.stats[5].base_stat),
      };
      setSearchResult(pokemonData);
      setIsSearching(true);
    } catch (e) {
      console.log("No Pokémon found:", e);
      setSearchResult(null);
      setIsSearching(true);
      
    } finally {
      setLoading(false);
    }
  }

  // 🔹 Reset back to full list
  function handleReset() {
    setQuery("");
    setSearchResult(null);
    setIsSearching(false);
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Text style={styles.title}>Pokédex</Text>

      {/* 🔍 Search bar */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.input}
          placeholder="Search Pokémon by name..."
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

      {/* 🔹 Reset Button */}
      {isSearching && (
        <TouchableOpacity onPress={handleReset} style={{ alignSelf: "center", marginBottom: 10 }}>
          <Text style={{ color: "#C22E28", fontWeight: "bold" }}>Reset</Text>
        </TouchableOpacity>
      )}

      <ScrollView contentContainerStyle={{ padding: 16, gap: 16 }}>
        {isSearching && searchResult ? (
          <PokemonCard
            key={searchResult.name}
            pokemon={searchResult}
            onPress={() => {
              const type = searchResult.types[0].type.name;
              const bgColor = (colorsByType[type as keyof typeof colorsByType]);
              router.push(
                `/details?title=${encodeURIComponent(searchResult.name)}&imageUrl=${encodeURIComponent(searchResult.image)}&type=${encodeURIComponent(type)}&bgColor=${encodeURIComponent(bgColor)}&height=${searchResult.height}&weight=${searchResult.weight}&hp=${searchResult.hp}&attack=${searchResult.attack}&defense=${searchResult.defense}&special_attack=${searchResult.special_attack}&special_defense=${searchResult.special_defense}&speed=${searchResult.speed}`
              );
            }}
          />
        ) : (
          pokemons.map((pokemon) => (
            <PokemonCard
              key={pokemon.name}
              pokemon={pokemon}
              onPress={() => {
                const type = pokemon.types[0].type.name;
                const bgColor = colorsByType[type as keyof typeof colorsByType];
                router.push(
                  `/details?title=${encodeURIComponent(pokemon.name)}&imageUrl=${encodeURIComponent(pokemon.image)}&type=${encodeURIComponent(type)}&bgColor=${encodeURIComponent(bgColor)}&height=${pokemon.height}&weight=${pokemon.weight}&hp=${pokemon.hp}&attack=${pokemon.attack}&defense=${pokemon.defense}&special_attack=${pokemon.special_attack}&special_defense=${pokemon.special_defense}&speed=${pokemon.speed}`
                );
              }}
            />
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  title: {
    color: "#C22E28",
    textAlign: "center",
    fontSize: 28,
    fontWeight: "bold",
    margin: 10,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 16,
    marginBottom: 10,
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
    marginLeft: 8,
    backgroundColor: "#6390F0",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
