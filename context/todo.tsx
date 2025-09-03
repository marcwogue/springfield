import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import Toast from "react-native-toast-message";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Types
export type TodoStatut = "non fait" | "fait" | "supprimé";

export interface Todo {
  id: number;
  name: string;
  dscription: string;
  statut: TodoStatut;
}

interface TodoContextType {
  todos: Todo[];
  history: Todo[];
  add: (tod: Todo) => void;
  supprimer: (id: number) => void;
  toggleStatut: (id: number) => void;
  clearHistory: () => void; // ✅ nouvelle méthode
}

// Contexte
const TodoContext = createContext<TodoContextType | undefined>(undefined);

// Clés de stockage
const TODOS_KEY = "@todos";
const HISTORY_KEY = "@history";

// Provider
export const TodoProvider = ({ children }: { children: ReactNode }) => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [history, setHistory] = useState<Todo[]>([]);

  // Charger les données depuis AsyncStorage au démarrage
  useEffect(() => {
    const loadData = async () => {
      try {
        const savedTodos = await AsyncStorage.getItem(TODOS_KEY);
        const savedHistory = await AsyncStorage.getItem(HISTORY_KEY);

        if (savedTodos) setTodos(JSON.parse(savedTodos));
        if (savedHistory) setHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.log("Erreur chargement todos:", e);
      }
    };
    loadData();
  }, []);

  // Fonction pour sauvegarder
  const saveData = async (todosToSave: Todo[], historyToSave: Todo[]) => {
    try {
      await AsyncStorage.setItem(TODOS_KEY, JSON.stringify(todosToSave));
      await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(historyToSave));
    } catch (e) {
      console.log("Erreur sauvegarde todos:", e);
    }
  };

  const add = (tod: Todo) => {
    const newTodos = [...todos, { ...tod, statut: "non fait" as TodoStatut }];
    const newHistory = [...history, { ...tod, statut: "non fait" as TodoStatut }];

    setTodos(newTodos);
    setHistory(newHistory);
    saveData(newTodos, newHistory);

    Toast.show({
      type: "success",
      text1: "Tâche ajoutée ✅",
      text2: tod.name,
    });
  };

  const toggleStatut = (id: number) => {
    const newTodos = todos.map((t) => {
      if (t.id === id) {
        const updated: Todo = {
          ...t,
          statut: t.statut === "fait" ? "non fait" : "fait",
        };
        setHistory((prev) => {
          const newHistory = [...prev, updated];
          saveData(
            todos.map((t) => (t.id === id ? updated : t)),
            newHistory
          );
          return newHistory;
        });
        return updated;
      }
      return t;
    });
    setTodos(newTodos);
  };

  const supprimer = (id: number) => {
    const removed = todos.find((t) => t.id === id);
    const newTodos = todos.filter((t) => t.id !== id);

    setTodos(newTodos);

    if (removed) {
      const removedWithStatus: Todo = { ...removed, statut: "supprimé" };
      const newHistory = [...history, removedWithStatus];
      setHistory(newHistory);
      saveData(newTodos, newHistory);

      Toast.show({
        type: "error",
        text1: "Tâche supprimée ❌",
        text2: removed.name,
      });
    }
  };

  // ✅ Nouvelle méthode pour vider l'historique
  const clearHistory = async () => {
    setHistory([]);
    try {
      await AsyncStorage.removeItem(HISTORY_KEY);
      Toast.show({
        type: "info",
        text1: "Historique vidé 🗑️",
      });
    } catch (e) {
      console.log("Erreur suppression historique:", e);
    }
  };

  return (
    <TodoContext.Provider
      value={{ todos, history, toggleStatut, add, supprimer, clearHistory }}
    >
      {children}
      <Toast />
    </TodoContext.Provider>
  );
};

// Hook pour utiliser le contexte
export const useTodos = () => {
  const context = useContext(TodoContext);
  if (!context)
    throw new Error("useTodos must be used within a TodoProvider");
  return context;
};
