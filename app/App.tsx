import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import OrdersScreen from "../app/orders"; // ton fichier orders.tsx
import AddOrderScreen from "../app/AddOrderScreen"; // le formulaire d'ajout

export type RootStackParamList = {
  Orders: undefined;
  AddOrder: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Orders">
        <Stack.Screen
          name="Orders"
          component={OrdersScreen}
          options={{ title: "Liste des commandes" }}
        />
        <Stack.Screen
          name="AddOrder"
          component={AddOrderScreen}
          options={{ title: "Ajouter une commande" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}