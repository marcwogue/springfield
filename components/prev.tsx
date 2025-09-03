import React from "react";
import { TouchableOpacity, Text } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import "../global.css"

export default function BackButton(props : {classNames : string}) {
  const navigation = useNavigation();

  return (
    <TouchableOpacity
      onPress={() => navigation.goBack()}
      className={` ${props.classNames}  absolute bottom-14 right-4 flex-row items-center bg-[#6C63FF] py-2 px-4 rounded-xl`}
    >
      <Ionicons name="arrow-back" size={20} color="white" />
      <Text className="text-white text-base font-bold ml-2">Retour</Text>
    </TouchableOpacity>
  );
}
