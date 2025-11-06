import { View, Text, Image, TouchableOpacity } from "react-native";
import { colorsByType, Pokemon } from "../types/pokemon"; // assuming your interfaces are exported there
// import { colorsByType } from "../constants/colors"; // optional, to keep it modular

interface PokemonCardProps {
  pokemon: Pokemon;
  onPress?: () => void;
}

export default function PokemonCard({ pokemon, onPress }: PokemonCardProps) {
    const mainType = pokemon.types[0]?.type.name;
  const bgColor = colorsByType[mainType] || "#ccc";
    // const bgColor = "#ccc";

  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        backgroundColor: bgColor + "80",
        padding: 20,
        borderRadius: 20,
        marginBottom: 16,
      }}
    >
      <Text
        style={{
          fontSize: 20,
          fontWeight: "bold",
          color: "#fff",
          textTransform: "capitalize",
        }}
      >
        {pokemon.name}
      </Text>

      <Text style={{ color: "#fff", marginBottom: 8 }}>{mainType}</Text>

      <View style={{ flexDirection: "row" }}>
        <Image source={{ uri: pokemon.image }} style={{ width: 120, height: 120 }} />
        {pokemon.image_back && (
          <Image source={{ uri: pokemon.image_back }} style={{ width: 120, height: 120 }} />
        )}
      </View>
    </TouchableOpacity>
  );
}
