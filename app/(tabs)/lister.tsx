'use client';

import React from "react";
import { View, Text, Pressable, ImageBackground, ScrollView } from "react-native";
import { useTodos } from "../../context/todo";
import { CheckCircle, Trash2 } from "lucide-react-native";
import BackButton from "@/components/prev";

export default function TodosPage() {
  const { todos, toggleStatut, supprimer } = useTodos();

  return (
    <ImageBackground
      source={require("../../assets/images/bgHome.jpeg")}
      className="flex-1"
      resizeMode="cover"
    >
      <ScrollView className="p-6">
        {todos.map(todo => (
          <View
            key={todo.id}
            className={`bg-yellow-400/20 border border-yellow-700 rounded-3xl p-4 mb-4 shadow-md`}
          >
            <Text
              className={`text-xl font-bold text-purple-800 mb-2 ${
                todo.statut == "fait" ? "line-through" : ""
              }`}
            >
              {todo.name}
            </Text>
            <Text
              className={`text-lg mb-4 ${todo.statut =="fait" ? "line-through" : ""}`}
            >
              {todo.dscription}
            </Text>

            <View className="flex-row justify-between">
              <Pressable
                onPress={() => toggleStatut(todo.id)}
                className="bg-green-500/30 py-2 px-4 rounded-xl border border-green-700 flex-row items-center"
              >
                <CheckCircle size={20} color="green" className="mr-2" />
                <Text className="text-green-800 font-bold">
                  {todo.statut=="fait" ? "Annuler" : "Terminé"}
                </Text>
              </Pressable>

              <Pressable
                onPress={() => supprimer(todo.id)}
                className="bg-red-500/30 py-2 px-4 rounded-xl border border-red-700 flex-row items-center"
              >
                <Trash2 size={20} color="red" className="mr-2" />
                <Text className="text-red-800 font-bold">Supprimer</Text>
              </Pressable>
            </View>
          </View>
        ))}

        {todos.length === 0 && (
          <Text className="text-center text-white text-xl mt-12">
            Aucun todo pour l'instant 😎
          </Text>
        )}
      </ScrollView>
      <BackButton classNames=""/>
    </ImageBackground>
  );
}
