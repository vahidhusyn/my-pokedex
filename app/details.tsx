import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, Text, Image, View, StyleSheet, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import StatBar from "./StatBar";

export default function Details() {
  const params = useLocalSearchParams();

  // ✅ Safely extract and cast params
  const name = (params.title as string) || (params.name as string) || "N/A";
  const image = params.imageUrl as string;
  const type = (params.type as string) || "N/A";
  const bgColor = (params.bgColor as string) || "#ccc";
  const height = Number(params.height) || 0;
  const weight = Number(params.weight) || 0;
  const hp = Number(params.hp) || 0;
  const attack = Number(params.attack) || 0;
  const defense = Number(params.defense) || 0;
  const special_attack = Number(params.special_attack) || 0;
  const special_defense = Number(params.special_defense) || 0;
  const speed = Number(params.speed) || 0;

  const pokemonName = name ? name[0].toUpperCase() + name.slice(1) : "";
  const typeName = type ? type[0].toUpperCase() + type.slice(1) : "";

  const [description, setDescription] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);

  console.log(params);

  // ✅ Fetch Pokémon flavor text
  useEffect(() => {
    if (pokemonName) fetchPokemonSpecies(pokemonName);
  }, [pokemonName]);

  async function fetchPokemonSpecies(name: string) {
    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${name.toLowerCase()}`);
      const data = await response.json();
      const flavor = data.flavor_text_entries.find((entry: any) => entry.language.name === "en");
      setDescription(flavor?.flavor_text.replace(/[\r\n\f]+/g, " ") || "No description available.");
    } catch (e) {
      console.log("Error fetching species info:", e);
      setDescription("No description found.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView>
      <ScrollView
        contentContainerStyle={{
          gap: 10,
          paddingHorizontal: 20,
          paddingVertical:20,
          backgroundColor: bgColor + "80",
          borderRadius: 20,
          marginHorizontal: 10,
          
        }}
      >
        <Text style={styles.title}>{pokemonName} Details</Text>

        <Image
          source={{ uri: image }}
          style={styles.image}
        />

        <View style={styles.container}>
          <View style={styles.item}>
            <Text style={styles.infoText}>Name: {pokemonName}</Text>
          </View>
          <View style={styles.item}>
            <Text style={[styles.infoText, { color: bgColor }]}>Type: {typeName}</Text>
          </View>
          <View style={styles.item}>
            <Text style={styles.infoText}>Weight: {weight}</Text>
          </View>
          <View style={styles.item}>
            <Text style={styles.infoText}>Height: {height}</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Base Stats:</Text>

        <View style={styles.container}>
          <View style={styles.item}>
            <StatBar statName="HP" statValue={hp} maxValue={255} typeColor={bgColor} />
          </View>
          <View style={styles.item}>
            <StatBar statName="Attack" statValue={attack} maxValue={190} typeColor={bgColor} />
          </View>
          <View style={styles.item}>
            <StatBar statName="Defense" statValue={defense} maxValue={230} typeColor={bgColor} />
          </View>
          <View style={styles.item}>
            <StatBar statName="S. Attack" statValue={special_attack} maxValue={194} typeColor={bgColor} />
          </View>
          <View style={styles.item}>
            <StatBar statName="S. Defense" statValue={special_defense} maxValue={230} typeColor={bgColor} />
          </View>
          <View style={styles.item}>
            <StatBar statName="Speed" statValue={speed} maxValue={200} typeColor={bgColor} />
          </View>
        </View>

        <Text style={styles.sectionTitle}>Description:</Text>
        {loading ? (
          <ActivityIndicator size="small" color={bgColor} style={{ marginTop: 10 }} />
        ) : (
          <Text style={styles.descText}>{description}</Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },
  image: {
    width: 200,
    height: 200,
    alignSelf: "center",
    backgroundColor: "#ffffff90",
    borderColor: "#000",
    borderWidth: 2,
    borderRadius: 20,
    marginBottom: 15,
  },
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  item: {
    width: "49%",
    backgroundColor: "#f8f8f8",
    marginBottom: 4,
    borderRadius: 6,
    padding: 5,
  },
  infoText: {
    fontSize: 15,
    textAlign: "center",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 10,
    marginBottom: 4,
  },
  descText: {
    fontSize: 14,
    color: "#333",
    lineHeight: 20,
  },
});
