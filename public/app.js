const dollars = (cents) => `$${(cents / 100).toFixed(2)}`;

async function getJson(url, options) {
  const response = await fetch(url, options);
  const body = await response.json();
  if (!response.ok) throw new Error(body.error ?? "Request failed");
  return body;
}

async function loadStore() {
  const [phones, plans] = await Promise.all([getJson("/api/phones"), getJson("/api/plans")]);

  const list = document.getElementById("phones");
  const phoneSelect = document.getElementById("phone-select");
  for (const phone of phones) {
    const item = document.createElement("li");
    item.className = "card";
    item.innerHTML = `
      <h3>${phone.name}</h3>
      <p>${phone.storageGb}GB${phone.supports5g ? " | 5G" : ""}${phone.esimCapable ? " | eSIM" : ""}</p>
      <p class="price">${dollars(phone.priceCents)}</p>
      <p class="stock">${phone.inStock > 0 ? `${phone.inStock} in stock` : "Out of stock"}</p>`;
    list.appendChild(item);
    phoneSelect.add(new Option(`${phone.name} ${phone.storageGb}GB`, phone.sku));
  }

  const planSelect = document.getElementById("plan-select");
  for (const plan of plans) {
    planSelect.add(new Option(`${plan.name} (${dollars(plan.monthlyCents)}/mo)`, plan.id));
  }
}

document.getElementById("checkout-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const result = document.getElementById("order-result");
  const form = new FormData(event.target);
  try {
    const order = await getJson("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        customerId: "web-customer",
        planId: form.get("planId"),
        items: [{ sku: form.get("sku"), quantity: Number(form.get("quantity")) }],
      }),
    });
    result.textContent = `Order ${order.id} placed. Total ${dollars(order.totalCents)}.`;
  } catch (error) {
    result.textContent = `Could not place order: ${error.message}`;
  }
});

loadStore();
