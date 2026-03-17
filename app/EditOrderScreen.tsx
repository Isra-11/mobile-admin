import React,{useEffect,useState} from "react";
import {View,Text,TextInput,ScrollView,ActivityIndicator,Alert} from "react-native";
import {useLocalSearchParams,useRouter} from "expo-router";
import {Card,Button} from "../src/ui/atoms";
import {colors} from "../src/ui/theme";

import {getOrders,updateOrder} from "../src/services/orders.service";

export default function EditOrderScreen(){

const {id} = useLocalSearchParams();
const router = useRouter();

const [loading,setLoading]=useState(true);
const [customerName,setCustomerName]=useState("");
const [phone,setPhone]=useState("");
const [address,setAddress]=useState("");
const [city,setCity]=useState("");

useEffect(()=>{

const load=async()=>{
const orders=await getOrders();
const order=orders.find((o:any)=>o._id===id);

if(order){
setCustomerName(order.customerName);
setPhone(order.phone);
setAddress(order.address);
setCity(order.city);
}

setLoading(false);
};

load();

},[]);

const handleUpdate=async()=>{

try{

await updateOrder(id as string,{
customerName,
phone,
address,
city
});

Alert.alert("Succès","Commande modifiée");

router.back();

}catch(err){

console.error(err);
Alert.alert("Erreur","Impossible de modifier la commande");

}

};

if(loading) return <ActivityIndicator/>;

return(

<ScrollView contentContainerStyle={{padding:16,backgroundColor:colors.bg}}>

<Card>

<Text style={{fontWeight:"900",fontSize:18,marginBottom:10}}>
Modifier commande
</Text>

<TextInput
placeholder="Nom client"
value={customerName}
onChangeText={setCustomerName}
style={{borderWidth:1,borderColor:"#ccc",padding:8,marginBottom:8}}
/>

<TextInput
placeholder="Téléphone"
value={phone}
onChangeText={setPhone}
style={{borderWidth:1,borderColor:"#ccc",padding:8,marginBottom:8}}
/>

<TextInput
placeholder="Adresse"
value={address}
onChangeText={setAddress}
style={{borderWidth:1,borderColor:"#ccc",padding:8,marginBottom:8}}
/>

<TextInput
placeholder="Ville"
value={city}
onChangeText={setCity}
style={{borderWidth:1,borderColor:"#ccc",padding:8,marginBottom:16}}
/>

<Button
title="Mettre à jour"
variant="orange"
onPress={handleUpdate}
/>

</Card>

</ScrollView>

);

}