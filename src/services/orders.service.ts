const API = "http://localhost:3000/orders";

export async function getOrders() {
  const res = await fetch(API);

  if (!res.ok) {
    console.error("API error:", res.status);
    return [];
  }

  const data = await res.json();

  return data.orders || data.data || data || [];
}

export async function createOrder(data:any) {
  const res = await fetch(API,{
    method:"POST",
    headers:{ "Content-Type":"application/json"},
    body: JSON.stringify(data)
  });

  return res.json();
}

export async function updateOrder(id:string,data:any) {
  const res = await fetch(`${API}/${id}`,{
    method:"PATCH",
    headers:{ "Content-Type":"application/json"},
    body: JSON.stringify(data)
  });

  return res.json();
}

export async function deleteOrder(id:string) {
  const res = await fetch(`${API}/${id}`,{
    method:"DELETE"
  });

  return res.json();
}