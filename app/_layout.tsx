import { Stack } from "expo-router";

export default function RootLayout() {
  return <Stack screenOptions={{headerShown:false}}>
    <Stack.Screen name="index" options={{title:"Pokedex"}}/>
    <Stack.Screen name="details"
    options={{
      title:"Details",
      headerBackButtonDisplayMode:"minimal",
      }}/>
    </Stack>;
}
