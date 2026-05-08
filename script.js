let total = 0;

function addToCart(product, price){

  let li = document.createElement("li");

  li.innerHTML = `
    ${product} - ₹${price}
    <button onclick="removeItem(this, ${price})">
      Remove
    </button>
  `;

  document.getElementById("cartItems")
    .appendChild(li);

  total += price;

  document.getElementById("total")
    .innerText = "Total: ₹" + total;
}

function removeItem(button, price){

  button.parentElement.remove();

  total -= price;

  document.getElementById("total")
    .innerText = "Total: ₹" + total;
}