import { Redirect, Stack, Tabs } from "expo-router"
import { useAuth } from "@clerk/clerk-expo"
import IonIcons from '@expo/vector-icons/Ionicons';
import { COLORS} from "../../constants/colors"

const TabsLayout = () => {
    const {isSignedIn} = useAuth()

    if(!isSignedIn) return <Redirect href={"/(auth)/sign-in"} />
  return (
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor:COLORS.primary,
          tabBarInactiveTintColor:COLORS.shadow,
          tabBarStyle: {
            backgroundColor:COLORS.white,
            borderTopColor:COLORS.shadow,
            borderTopWidth: 1,
            paddingBottom: 8,
            paddingTop: 15,
            height: 80
          },
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: "600"
          }
        }}
      >

        <Tabs.Screen name="index" options={{title:"Recipes",tabBarIcon:({color,size})=><IonIcons name="restaurant" size={size} color={color}/> ,headerShown: false}} />
        <Tabs.Screen name="search" options={{title:"Search",tabBarIcon:({color,size})=><IonIcons name="search" size={size} color={color}/>,headerShown: false}} />
        <Tabs.Screen name="favorites" options={{title:"Favorites", tabBarIcon:({color,size})=><IonIcons name="heart" size={size} color={color}/> ,headerShown: false}} />

      </Tabs>
  )
}

export default TabsLayout