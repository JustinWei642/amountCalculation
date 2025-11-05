const items = document.querySelectorAll(".item");
const saveBtn = document.querySelector(".save");
const totalDisplay = document.querySelector(".total");

let pendingChanges = Array(items.length).fill(0);

// 更新暫時變化顯示
function updatePendingDisplay() {
  items.forEach((item, i) => {
    const x = item.querySelector(".x");
    const change = pendingChanges[i];
    if (change > 0) x.textContent = `+${change}`;
    else if (change < 0) x.textContent = `${change}`;
    else x.textContent = "";
  });
}

// 更新每個項目的小計
function updateSubtotals() {
  items.forEach((item) => {
    const price = parseFloat(
      item.querySelector(".price").textContent.replace("$", "")
    );
    const number = parseInt(item.querySelector(".number").textContent);
    const subtotal = price * number;
    item.querySelector(".subtotal").textContent = `Subtotal: $${subtotal}`;
  });
}

// 更新總金額
function updateTotal() {
  let total = 0;
  items.forEach((item) => {
    const price = parseFloat(
      item.querySelector(".price").textContent.replace("$", "")
    );
    const count = parseInt(item.querySelector(".number").textContent);
    total += price * count;
  });
  totalDisplay.textContent = `Total Amount: $${total}`;
}

// + / - 按鈕事件
items.forEach((item, i) => {
  const plus = item.querySelector(".plus");
  const minus = item.querySelector(".minus");

  plus.addEventListener("click", () => {
    pendingChanges[i]++;
    updatePendingDisplay();
  });

  minus.addEventListener("click", () => {
    pendingChanges[i]--;
    updatePendingDisplay();
  });
});

// 確定按鈕事件
saveBtn.addEventListener("click", () => {
  items.forEach((item, i) => {
    const numEl = item.querySelector(".number");
    let newValue = parseInt(numEl.textContent) + pendingChanges[i];
    if (newValue < 0) newValue = 0;
    numEl.textContent = newValue;
    pendingChanges[i] = 0;
  });
  updatePendingDisplay();
  updateSubtotals();
  updateTotal();
});
