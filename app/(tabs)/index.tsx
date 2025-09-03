import React from "react";
import { Link } from "expo-router";
import { Image, ImageBackground, Text, View } from "react-native";
import { PlusCircle,List,Timer } from "lucide-react-native";
import { Entypo, } from "@expo/vector-icons";
import Fontawesome from "@expo/vector-icons/FontAwesome";
export default function TabOneScreen() {
  return (
   
      <ImageBackground
      source={require("../../assets/images/bgHome.jpeg")}
      className="flex-1"
      resizeMode="cover" // "cover" = occupe tout l'écran
      >
       <View className="w-full   p-4">
        <Link href={'/(tabs)'} className=" items-center text-center mt-6 w-full flex justify-center">
          
          <Image
            source={require("../../assets/images/spring.jpeg")}
            className="w-32 h-32 object-cover m-auto inline-block  rounded-lg"
          />
      </Link>
      <View>
        <Text className=" text-3xl text-purple-800 capitalize font-extrabold">
          Spingfield : todo
        </Text>
        <Text className="flex text-center text-xl font-extrabold my-8 capitalize">
          welcome to the springfield to do list
        </Text>
      </View>
      <View className="  flex flex-row flex-wrap my-32  justify-between">
        <Link href={'/(tabs)/ajouter'}>
        <View className="  bg-yellow-400/20 py-4 px-2 rounded-2xl border border-yellow-700">
          <Text >
          <PlusCircle className="  mx-auto"/>ajouter
          </Text>
        </View>
        </Link>
        
        <Link href={'/(tabs)/lister'}>
        <View className="  bg-green-400/20 py-4 px-2 rounded-2xl border border-green-700">
          <Text>
            <List className=" mx-auto"/> voir la liste 
          </Text>
          
        </View>
        </Link>

        <Link href={'/(tabs)/history'}>
        <View className="  bg-red-400/20 py-4 px-2 rounded-2xl border border-red-700">
          <Text>
            <Timer className=" mx-auto"/> historique
          </Text>
          
        </View>
        
        </Link>


      </View>

      <Link href={'/(tabs)/faq'}>
      
      <View className=" bg-blue-400/20 py-4 px-2 w-full text-center rounded-2xl border border-blue-700">
        <Text className=" text-center font-bold text-2xl">
          à propos de l'auteur!!!
        </Text>
      </View>
      
      </Link>

    </View>

      </ImageBackground>
      
  );
}
