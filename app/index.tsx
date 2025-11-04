import {useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, Text, Image, View, StyleSheet, TouchableOpacity, TextInput } from "react-native"; 
import { SafeAreaView } from 'react-native-safe-area-context';

interface Pokemon{
  name: string;
  height:number;
  weight:number;
  image: string;
  image_back: string;
  hp:number;
  attack:number;
  defense:number;
  special_attack:number;
  special_defense:number;
  speed:number;
  types:PokemonType[];
}

interface PokemonType{
  type:{
    name:string;
    url:string;
    color:string;
  };
}

const colorsByType = {
  normal: "#A8A77A",
  fire: "#EE8130",
  water: "#6390F0",
  electric: "#F7D02C",
  grass: "#7AC74C",
  ice: "#96D9D6",
  fighting: "#C22E28",
  poison: "#A33EA1",
  ground: "#E2BF65",
  flying: "#A98FF3",
  psychic: "#F95587",
  bug: "#A6B91A",
  rock: "#B6A136",
  ghost: "#735797",
  dragon: "#6F35FC",
  dark: "#705746",
  steel: "#B7B7CE",
  fairy: "#D685AD",
};


export default function Index() {

  const router = useRouter()
  const [fetchPokemonByNumber, setfetchPokemonByNumber] = useState(10);
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);

  // console.log(JSON.stringify(pokemons[0],null,2));
  
  useEffect(()=>{
    //call this function in the starting
    fetchPokemons()
  },[]) 

  async function fetchPokemons() {
    try {
      const response = await fetch(
        "https://pokeapi.co/api/v2/pokemon/?limit=15"
      )

      const data = await response.json();

      //fetch detailed info for each pokemon in parallel
      
      const detailedPokemonInfo = await Promise.all(
        data.results.map(async (pokemon:any)=>{
          const res = await fetch(pokemon.url);
          const details = await res.json();          
          
          return{
            name: pokemon.name,
            image: details.sprites.other.home.front_default, //main sprite
            image_back: details.sprites.front_default, //main sprite
            types: details.types, //main sprite
            height:details.height,
            weight:details.weight,
            hp:Number(details.stats[0].base_stat),
            attack:Number(details.stats[1].base_stat),
            defense:details.stats[2].base_stat,
            special_attack:details.stats[3].base_stat,
            special_defense:details.stats[4].base_stat,
            speed:details.stats[5].base_stat,
            

          };
        })
      );


      setPokemons(detailedPokemonInfo);
    
      
      

    } catch (e) {
      console.log(e);
    }
  }
  
  return (
    <SafeAreaView style={{marginBottom:50,paddingBottom:20}}>
      <View style={{flexDirection:"row",alignSelf:"center"}}>
        <Text style={{color:"#C22E28",textAlign:"center",fontSize:20, fontWeight:"bold", margin:10}}>Pokedex</Text>
        <Image source={require('../assets/images/pokeball.png')} style={{height:30,width:30,alignSelf:"center"}}/>
      </View>
        
      <ScrollView 
        contentContainerStyle={{
          gap:15,
          padding:24,
          
        }}>

        {pokemons.map((pokemon)=>(
          
          <TouchableOpacity
            key={pokemon.name}
          onPress={() =>
            {const type = pokemon.types[0].type.name;
              //@ts-ignore
            const bgColor = colorsByType[type];

            router.push(`/details?name=${encodeURIComponent(pokemon.name)}&image=${encodeURIComponent(pokemon.image)}&type=${encodeURIComponent(type)}&bgColor=${encodeURIComponent(bgColor)}&height=${encodeURIComponent(pokemon.height)}&weight=${encodeURIComponent(pokemon.weight)}&hp=${encodeURIComponent(pokemon.hp)}&attack=${encodeURIComponent(pokemon.attack)}&defense=${encodeURIComponent(pokemon.defense)}&special_attack=${encodeURIComponent(pokemon.special_attack)}&special_defense=${encodeURIComponent(pokemon.special_defense)}&speed=${encodeURIComponent(pokemon.speed)}`
            )
          }}
          
          style={{
            //@ts-ignore
            backgroundColor:colorsByType[pokemon.types[0].type.name]+50,
            padding:20,
            borderRadius:20,
          }}>

          <View >
            <Text style={styles.name}>{pokemon.name}</Text>
            {/* <Text style={styles.name}>Weight: {pokemon.weight}</Text>
            <Text style={styles.name}>Height: {pokemon.height}</Text> */}
            <Text style={styles.type}>{pokemon.types[0].type.name} </Text>

            <View
              style={{
                flexDirection:"row",
              }}>
            
            <Image source={{uri:pokemon.image}}
              style={{width:120,height:120}}
            />
            <Image source={{uri:pokemon.image_back}}
              style={{width:120,height:120}}
            />
          </View>
        </View>
        </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  name:{
    fontSize:20,
    fontWeight:'bold',
    textAlign:'center',
    
  },
  type:{
    fontSize:14,
    fontWeight:'bold',
    color:'gray',
    textAlign:'center',
    
  },
})