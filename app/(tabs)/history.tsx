'use client';

import React from "react";
import { View, Text, ScrollView, ImageBackground, TouchableOpacity } from "react-native";
import { useTodos } from "../../context/todo";
import BackButton from "@/components/prev";
import { Ionicons } from "@expo/vector-icons";

export default function HistoriquePage() {
  const { history, clearHistory } = useTodos();

  return (
    <ImageBackground
      source={require("../../assets/images/bgHome.jpeg")}
      className="flex-1"
      resizeMode="cover"
    >
      {/* Header avec titre + bouton clear */}
      <View className="flex-row justify-between items-center p-6">
       
        <Text className="text-2xl font-extrabold text-purple-800 text-center flex-1">
          Historique des Tâches
        </Text>
        <TouchableOpacity
          onPress={clearHistory}
          className="bg-red-500/90 p-2 rounded-full shadow-lg ml-2"
        >
          <Ionicons name="trash" size={22} color="white" />
        </TouchableOpacity>
      </View>

      {/* Liste */}
      <ScrollView className="px-6">
        {history.map((todo, index) => (
          <View
            key={index}
            className="bg-gray-300/30 border border-gray-500 rounded-3xl p-4 mb-4 shadow-md"
          >
            <Text
              className={`text-xl font-bold mb-2 ${
                todo.statut === "fait"
                  ? "line-through text-green-800"
                  : todo.statut === "supprimé"
                  ? "text-red-700"
                  : "text-purple-800"
              }`}
            >
              {todo.name}
            </Text>
            <Text
              className={`text-lg mb-2 ${
                todo.statut === "fait"
                  ? "line-through text-green-700"
                  : todo.statut === "supprimé"
                  ? "text-red-500"
                  : "text-gray-800"
              }`}
            >
              {todo.dscription}
            </Text>
            <Text className="text-sm text-gray-600 italic">
              {todo.statut === "fait"
                ? "Terminée"
                : todo.statut === "non fait"
                ? "En attente"
                : "Supprimée"}
            </Text>
          </View>
        ))}

        {history.length === 0 && (
          <Text className="text-center text-white text-xl mt-12">
            Aucun historique pour l'instant 😎
          </Text>
        )}
      </ScrollView>
      <BackButton classNames="" />
    </ImageBackground>
  );
}
