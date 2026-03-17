import React, {useEffect, useState} from "react";
import {
View,
Text,
ScrollView,
Pressable,
ActivityIndicator,
useWindowDimensions
} from "react-native";
import { useRouter } from "expo-router";
import {Card, Button} from "../src/ui/atoms";
import {colors} from "../src/ui/theme";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback } from "react";
import {
getOrders,
updateOrder,
deleteOrder
} from "../src/services/orders.service";

export default function OrdersScreen() {

const {width} = useWindowDimensions();
const isWide = width >= 900;

const [orders,setOrders] = useState<any[]>([]);
const [loading,setLoading] = useState(true);
const [hovered,setHovered] = useState<string|null>(null);

const load = async () => {
  setLoading(true);

  const data = await getOrders();
  setOrders(data);

  setLoading(false);
};

useFocusEffect(
  useCallback(() => {
    load();
  }, [])
);

const changeStatus = async(id:string,status:string)=>{
await updateOrder(id,{status});
load();
};

const remove = async(id:string)=>{
await deleteOrder(id);
load();
};
const router = useRouter();

const addOrder = () => {
  router.push("/AddOrderScreen");
};
return(

<View style={{flex:1,backgroundColor:colors.bg}}>

{/* HEADER */}

<View style={{
backgroundColor:colors.blue,
padding:16,
flexDirection:"row",
justifyContent:"space-between",
alignItems:"center"
}}>

<Text style={{color:"white",fontWeight:"900",fontSize:18}}>
Commandes
</Text>

<Button
  title="➕ Ajouter commande"
  variant="orange"
  onPress={addOrder}
/>

</View>

<ScrollView contentContainerStyle={{padding:16}}>

{loading ? (
<ActivityIndicator/>
) : (

<Card>

{/* TABLE HEADER */}

<View style={{
flexDirection:"row",
paddingBottom:10,
borderBottomWidth:1,
borderColor:"#E5E7EB"
}}>

<Text style={{flex:1,fontWeight:"900"}}>ID</Text>
<Text style={{flex:2,fontWeight:"900"}}>Produits</Text>
<Text style={{flex:2,fontWeight:"900"}}>Client</Text>
<Text style={{flex:2,fontWeight:"900"}}>Date</Text>
<Text style={{flex:1,fontWeight:"900"}}>Livraison</Text>
<Text style={{flex:1,fontWeight:"900"}}>Statut</Text>
<Text style={{flex:1,fontWeight:"900"}}>Total</Text>
<Text style={{flex:1,fontWeight:"900"}}>Actions</Text>

</View>

{/* ORDERS */}

{Array.isArray(orders) && orders.map(order => {

return(

<View
key={order._id}
style={{
flexDirection:"row",
paddingVertical:14,
borderBottomWidth:1,
borderColor:"#F1F5F9"
}}
>

<Text style={{flex:1}}>
{order._id.slice(-6)}
</Text>

<Text style={{flex:2}}>
{order.items?.map((i:any)=>i.product?.name).join(", ")}
</Text>

<Text style={{flex:2}}>
{order.customerName}
</Text>

<Text style={{flex:2}}>
{new Date(order.createdAt).toLocaleDateString()}
</Text>

<Text style={{flex:1}}>
{order.deliveryCompany}
</Text>

{/* STATUS */}

<View style={{flex:1}}>

<Pressable
onHoverIn={()=>setHovered(order._id)}
onHoverOut={()=>setHovered(null)}
style={{
padding:6,
borderRadius:6,
backgroundColor:"#EFF6FF"
}}
>

<Text style={{fontWeight:"900"}}>
{order.status}
</Text>

</Pressable>

{/* HISTORY POPUP */}

{hovered===order._id && (
  <View style={{
    position:"absolute",
    top:30,
    left:0,
    backgroundColor:"white",
    borderWidth:1,
    borderColor:"#E5E7EB",
    borderRadius:8,
    padding:10,
    width:220,
    zIndex:10
  }}>
    {(order.history || []).map((h:any,i:number)=>(
      <View key={i} style={{marginBottom:6}}>
        <Text style={{fontWeight:"900"}}>{h.status}</Text>
        <Text style={{fontSize:12,color:"#6B7280"}}>{h.changedBy}</Text>
        <Text style={{fontSize:12,color:"#6B7280"}}>
          {new Date(h.date).toLocaleString()}
        </Text>
      </View>
    ))}
  </View>
)}

</View>

<Text style={{flex:1,fontWeight:"900"}}>
{order.total} dt
</Text>

<View style={{flexDirection:"row",gap:10,flex:1}}>

<Button
title="✏"
variant="ghost"
onPress={()=>router.push(`/EditOrderScreen?id=${order._id}`)}
/>
<Button
title="✔"
variant="ghost"
onPress={()=>changeStatus(order._id,"confirmee")}
/>

<Button
title="🚚"
variant="ghost"
onPress={()=>changeStatus(order._id,"livree")}
/>

<Button
title="❌"
variant="orange"
onPress={()=>remove(order._id)}
/>

</View>

</View>

);

})}

</Card>

)}

</ScrollView>

</View>

);

}