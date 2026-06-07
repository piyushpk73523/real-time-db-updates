const socket = io("http://localhost:5000");

const ordersList = document.getElementById("orders");

async function loadOrders() {
  const response = await fetch("http://localhost:5000/orders");

  const orders = await response.json();

  ordersList.innerHTML = "";

  orders.forEach((order) => {
    const li = document.createElement("li");

    li.innerHTML = `<strong>${order.customer_name}</strong>
             | ${order.product_name}
             | ${order.status}`;

    ordersList.appendChild(li);
  });
}

socket.on("order_update", () => {
  loadOrders();
});

loadOrders();
