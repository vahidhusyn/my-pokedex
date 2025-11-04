import { useLocalSearchParams, Stack } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, Text, Image, View, StyleSheet } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
import StatBar from "./StatBar";




export default function Details() {

    const {name,image,type,bgColor,height,weight,hp,attack,defense,special_attack,special_defense,speed } = useLocalSearchParams();
    // console.log("Params:", hp);

    const [pokemonInfo, setPokemonInfo] = useState();
    const params = useLocalSearchParams();
    const pokemonName = params.name[0].toUpperCase() + params.name.slice(1); 
    const typeName = params.type[0].toUpperCase() + params.type.slice(1); 

    useEffect(()=>{
        fetchPokemonByName(pokemonName as string);
    },[])

    async function fetchPokemonByName(name:string) {
        try {
            const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon-species/${name}`)
            
            const data = await response.json();
            const pikachu_sprite_url = data["flavor_text_entries"][10]["flavor_text"];
            setPokemonInfo(pikachu_sprite_url.replace(/[\r\n]+/gm, " "));
            // console.log(JSON.stringify(pikachu_sprite_url,null,2));
            

        } catch (e) {
            console.log(e);
        }
    }
    
    return (
        <SafeAreaView>
        <ScrollView 
        contentContainerStyle={{
            gap:10,
            padding:20,
            backgroundColor:bgColor + "50",
            borderRadius:20,
            margin:10,
        }}>
            
            <Text style={{ fontSize: 20, fontWeight: 'bold',textAlign:'center'}}>{pokemonName} Details</Text>
            
            <Image source={{ uri: image as string }} style={{ width: 200, height: 200,backgroundColor:"#ffffff80", borderColor:"#000", borderWidth:2,paddingBottom:10,marginBottom:10,alignSelf:"center" }} />

            <View style={styles.container}>
                <View style={styles.item}>
                    <Text style={{ fontSize: 15,textAlign:"center"}}>Name: {pokemonName}</Text>
                </View>
                <View style={styles.item}>
                    <Text style={{ fontSize: 15,color:bgColor as string,textAlign:"center"}}>Type: {typeName}</Text>
                </View>

                <View style={styles.item}>
                    <Text style={{ fontSize:15,textAlign:"center"}}>Weight: {weight}</Text>
                </View>
                <View style={styles.item}>
                   <Text style={{ fontSize:15, textAlign:"center"}}>Height: {height}</Text>
                </View>
            </View>

            <Text style={{textAlign:"left",fontWeight:"bold"}}>Base Stats:</Text>

            <View style={styles.container}>
                <View style={styles.item}>
                    <StatBar
                        statName="HP"
                        statValue={Number(hp) || 0}
                        maxValue={255}
                        typeColor={bgColor as string}
                    />
                </View>
                <View style={styles.item}>
                    <StatBar
                        statName="attack"
                        statValue={Number(attack) || 0}
                        maxValue={190}
                        typeColor={bgColor as string}
                    />
                </View>

                <View style={styles.item}>
                    <StatBar
                statName="defense"
                statValue={Number(defense) || 0}
                maxValue={230}
                typeColor={bgColor as string}
            />
                </View>
                <View style={styles.item}>
                    <StatBar
                statName="S. Attack"
                statValue={Number(special_attack) || 0}
                maxValue={194}
                typeColor={bgColor as string}
            />
                </View>

                <View style={styles.item}>
                    <StatBar
                statName="S. Defense"
                statValue={Number(special_defense) || 0}
                maxValue={230}
                typeColor={bgColor as string}
            />
                </View>
                <View style={styles.item}>
                    <StatBar
                        statName="speed"
                        statValue={Number(speed) || 0}
                        maxValue={200}
                        typeColor={bgColor as string}
                    />
                </View>
            </View>
            
            <Text style={{ fontSize: 15, marginTop: 2, textAlign:"left", fontWeight:"bold"}}>Description: </Text>
            <Text style={{fontWeight:"normal"}}>{pokemonInfo}</Text>
            
            
            {/* <Text style={{textAlign:"center"}} >{pokemonName} Details</Text>
            <Image source={{uri:pokemonInfo}} style={{width:200,height:200}}/> */}
        </ScrollView>
        </SafeAreaView>
        
    );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between', // Adjust as needed for spacing
  },
  item: {
    width: '49%', // Approximately 50% for two columns, adjust for spacing
    backgroundColor: '#f0f0f0',
    marginBottom: 2,
    borderRadius: 5,
    padding:5
  },
});