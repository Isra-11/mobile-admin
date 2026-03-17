import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  ActivityIndicator,
  Alert,
} from "react-native";
import { Button, Card } from "../src/ui/atoms";
import { colors } from "../src/ui/theme";
import { createOrder } from "../src/services/orders.service";
import { useRouter } from "expo-router";
import { getProducts } from "../src/services/products.service";
import { Product } from "@/src/types/product";

type ProductOption = {
  _id: string;
  name: string;
  price: number;
};

//const [products,setProducts] = useState<ProductOption[]>([]);

export default function AddOrderScreen({ navigation }: any) {
  const [products,setProducts] = useState<ProductOption[]>([]);
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [email, setEmail] = useState("");
  const [deliveryCompany, setDeliveryCompany] = useState("");

  const [selectedProducts, setSelectedProducts] = useState<
    { product: ProductOption; quantity: number }[]
  >([]);

  const [loading, setLoading] = useState(false);
const router = useRouter();
  const toggleProduct = (product: ProductOption) => {
    const existing = selectedProducts.find((p) => p.product._id === product._id);
    if (existing) {
      setSelectedProducts(selectedProducts.filter((p) => p.product._id !== product._id));
    } else {
      setSelectedProducts([...selectedProducts, { product, quantity: 1 }]);
    }
  };
const [deliveryFee, setDeliveryFee] = useState("0");

  const changeQuantity = (productId: string, qty: number) => {
    setSelectedProducts(
      selectedProducts.map((p) =>
        p.product._id === productId ? { ...p, quantity: qty } : p
      )
    );
  };
useEffect(() => {
  const loadProducts = async () => {
    try {
      const data = await getProducts();

      const formatted: ProductOption[] = data.map((p: Product) => ({
        _id: p._id,
        name: p.name,
        price: p.price ?? 0
      }));

      setProducts(formatted);

    } catch (err) {
      console.error("error loading products", err);
    }
  };

  loadProducts();
}, []);
  const handleSubmit = async () => {
    if (!customerName || !phone || selectedProducts.length === 0) {
      Alert.alert("Erreur", "Veuillez remplir tous les champs et sélectionner au moins un produit.");
      return;
    }

    const payload = {
      customerName,
      phone,
      address,
      city,
      email,
      deliveryCompany,
      items: selectedProducts.map((p) => ({
        product: p.product._id,
        quantity: p.quantity,
        price: p.product.price,
        deleveryFree: Number(deliveryFee)
      })),
    };

    setLoading(true);
    try {
      await createOrder(payload);
      Alert.alert("Succès", "Commande ajoutée !");
      router.back(); // Retour à la liste des commandes
    } catch (err) {
      console.error(err);
      Alert.alert("Erreur", "Impossible d'ajouter la commande");
    }
    setLoading(false);
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 16, backgroundColor: colors.bg }}>
      <Card>
        <Text style={{ fontWeight: "900", fontSize: 18, marginBottom: 10 }}>Client</Text>
        <TextInput
          placeholder="Nom"
          value={customerName}
          onChangeText={setCustomerName}
          style={{ borderWidth: 1, borderColor: "#ccc", padding: 8, marginBottom: 8 }}
        />
        <TextInput
          placeholder="Téléphone"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
          style={{ borderWidth: 1, borderColor: "#ccc", padding: 8, marginBottom: 8 }}
        />
        <TextInput
          placeholder="Adresse"
          value={address}
          onChangeText={setAddress}
          style={{ borderWidth: 1, borderColor: "#ccc", padding: 8, marginBottom: 8 }}
        />
        <TextInput
          placeholder="Ville"
          value={city}
          onChangeText={setCity}
          style={{ borderWidth: 1, borderColor: "#ccc", padding: 8, marginBottom: 8 }}
        />
        <TextInput
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          style={{ borderWidth: 1, borderColor: "#ccc", padding: 8, marginBottom: 8 }}
        />
        <TextInput
          placeholder="Entreprise de livraison"
          value={deliveryCompany}
          onChangeText={setDeliveryCompany}
          style={{ borderWidth: 1, borderColor: "#ccc", padding: 8, marginBottom: 16 }}
        />
        <TextInput
          placeholder="Frais de livraison"
          value={deliveryFee}
          onChangeText={setDeliveryFee}
          keyboardType="numeric"
          style={{ borderWidth: 1, borderColor: "#ccc", padding: 8, marginBottom: 16 }}
        />


        <Text style={{ fontWeight: "900", fontSize: 18, marginBottom: 10 }}>Produits</Text>
        {products.map((p)=>{
          const selected = selectedProducts.find((s) => s.product._id === p._id);
          return (
            <View
              key={p._id}
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 8,
              }}
            >
              <Text>{p.name} ({p.price} dt)</Text>
              {selected ? (
                <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
                  <Button
                    title="-"
                    variant="ghost"
                    onPress={() =>
                      changeQuantity(p._id, Math.max(1, (selected?.quantity || 1) - 1))
                    }
                  />
                  <Text>{selected.quantity}</Text>
                  <Button title="+" variant="ghost" onPress={() =>
                    changeQuantity(p._id, selected.quantity + 1)
                  }/>
                  <Button title="Supprimer" variant="orange" onPress={() => toggleProduct(p)} />
                </View>
              ) : (
                <Button title="Ajouter" variant="orange" onPress={() => toggleProduct(p)} />
              )}
            </View>
          );
        })}

        {loading ? (
          <ActivityIndicator />
        ) : (
          <Button title="Créer la commande" variant="orange" onPress={handleSubmit} />
        )}
      </Card>
    </ScrollView>
  );
}