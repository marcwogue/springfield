'use client';

import React, { useState } from "react";
import { View, Text, TextInput, Pressable, ImageBackground } from "react-native";
import { PlusCircle } from "lucide-react-native";
import { useTodos, Todo } from "../../context/todo";
import { useRouter } from "expo-router";
import BackButton from "@/components/prev";

export default function AddTodoPage() {
  const { add } = useTodos();
  const router = useRouter();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const handleAdd = () => {
    if (!name.trim()) return;

    const newTodo: Todo = {
      id: Date.now(),
      name,
      dscription: description,
      statut: "non fait",
    };

    add(newTodo);
    router.push("/"); // retourne à l'accueil
  };

  return (
    <ImageBackground
      source={require("../../assets/images/bgHome.jpeg")}
      className="flex-1"
      resizeMode="cover"
    >
      <View className="flex-1 p-6 justify-center">
        <View className="bg-yellow-400/20 border border-yellow-700 rounded-3xl p-6 shadow-md">
          <View className="items-center mb-4">
            <PlusCircle size={50} color="yellow" />
            <Text className="text-2xl font-extrabold text-purple-800 mt-2">Ajouter une tâche</Text>
          </View>

          <TextInput
            placeholder="Nom de la tâche"
            value={name}
            onChangeText={setName}
            className="bg-white/80 p-3 rounded-lg mb-4 text-lg"
          />
          <TextInput
            placeholder="Description"
            value={description}
            onChangeText={setDescription}
            className="bg-white/80 p-3 rounded-lg mb-6 text-lg"
          />

          <Pressable
            onPress={handleAdd}
            className="bg-purple-600/70 py-3 rounded-2xl border border-purple-800"
          >
            <Text className="text-white font-bold text-center text-lg">
              Ajouter
            </Text>
          </Pressable>
        </View>
      </View>
      <BackButton classNames="  "/>
    </ImageBackground>
  );
}
