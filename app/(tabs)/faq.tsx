'use client';

import BackButton from "@/components/prev";
import React from "react";
import { View, Text, ScrollView, Image, ImageBackground } from "react-native";

export default function AboutPage() {
  return (
    <ImageBackground
      source={require("../../assets/images/bgHome.jpeg")}
      className="flex-1"
      resizeMode="cover"
    >
      <ScrollView className="p-6">
        <Text className="text-3xl font-extrabold text-purple-800 mb-6 text-center">
          À propos de moi
        </Text>

        <View className="bg-yellow-400/20 border border-yellow-700 rounded-3xl p-6 mb-6 shadow-md">
          <Image
            source={require("../../assets/images/spring.jpeg")}
            className="w-32 h-32 rounded-full mb-4 mx-auto"
          />
          <Text className="text-xl font-bold text-purple-800 mb-2 text-center">
            Jean Marc Wogue Deffo
          </Text>
          <Text className="text-lg text-gray-800 text-center mb-4">
            Développeur Web Front-end certifié Meta, passionné par React et React Native.
          </Text>
          <Text className="text-base text-gray-700 leading-6">
            J'ai développé cette application "Springfield Todo List" pour apprendre et expérimenter
            le développement mobile avec React Native et Expo. L'application permet de créer,
            marquer comme fait, supprimer et suivre l'historique de toutes les tâches. J'ai utilisé
            Tailwind (via NativeWind) pour le style, AsyncStorage pour la persistance, et
            react-native-toast-message pour les notifications.
          </Text>
        </View>

        <View className=" mb-72 bg-green-400/20 border border-green-700 rounded-3xl p-6 shadow-md">
          <Text className="text-xl font-bold text-purple-800 mb-2 text-center">
            Mon approche
          </Text>
          <Text className="text-base text-gray-700 leading-6">
            J'ai structuré le projet avec un contexte React pour gérer les todos et leur historique
            de manière globale. Chaque action (ajout, suppression, marque comme fait) est enregistrée
            et sauvegardée dans le stockage local pour que l'application se souvienne de toutes les
            tâches même après fermeture. Le design s'inspire de l'univers des Simpsons, avec un thème
            coloré et ludique pour rendre l'expérience utilisateur plus agréable.
          </Text>
        </View>
      </ScrollView>
      <BackButton classNames=""/>
    </ImageBackground>
  );
}
