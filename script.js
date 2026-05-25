let items = [];

function changeCalculationType() {
  const type = document.getElementById("calculationType").value;

  const weightInputBox = document.getElementById("weightInputBox");
  const pieceInputBox = document.getElementById("pieceInputBox");
  const deductInputBox = document.getElementById("DeductInputBox");

  if (type === "weight") {
    weightInputBox.style.display = "block";
    pieceInputBox.style.display = "none";
    deductInputBox.style.display = "none";
  } else if (type === "piece") {
    weightInputBox.style.display = "none";
    pieceInputBox.style.display = "block";
    deductInputBox.style.display = "none";
  } else if (type === "deduct") {
    weightInputBox.style.display = "none";
    pieceInputBox.style.display = "none";
    deductInputBox.style.display = "block";
  }
}

function addItem() {
  const type = document.getElementById("calculationType").value;
  const name = document.getElementById("itemName").value.trim();

  if (name === "") {
    alert("Please enter item name.");
    return;
  }

  let quantity = "-";
  let unitPrice = 0;
  let unitLabel = "-";
  let total = 0;
  let deductAmount = 0;

  if (type === "weight") {
    quantity = parseFloat(document.getElementById("itemWeight").value);
    unitPrice = parseFloat(document.getElementById("itemPricePerKg").value);
    unitLabel = "kg";

    if (isNaN(quantity) || isNaN(unitPrice)) {
      alert("Please enter weight and price per kg correctly.");
      return;
    }

    if (quantity <= 0 || unitPrice <= 0) {
      alert("Weight and price must be greater than 0.");
      return;
    }

    total = quantity * unitPrice;

  } else if (type === "piece") {
    quantity = parseInt(document.getElementById("itemPiece").value);
    unitPrice = parseFloat(document.getElementById("itemPricePerPiece").value);
    unitLabel = "piece";

    if (isNaN(quantity) || isNaN(unitPrice)) {
      alert("Please enter quantity and price per piece correctly.");
      return;
    }

    if (quantity <= 0 || unitPrice <= 0) {
      alert("Quantity and price must be greater than 0.");
      return;
    }

    total = quantity * unitPrice;

  } else if (type === "deduct") {
    deductAmount = parseFloat(document.getElementById("itemPriceDeduct").value);

    if (isNaN(deductAmount)) {
      alert("Please enter the deduct price.");
      return;
    }

    if (deductAmount <= 0) {
      alert("Deduction must be greater than 0.");
      return;
    }

    unitPrice = deductAmount;
    total = -deductAmount;
  }

  const item = {
    name: name,
    type: type,
    quantity: quantity,
    unitLabel: unitLabel,
    unitPrice: unitPrice,
    deductAmount: deductAmount,
    total: total
  };

  items.push(item);

  clearForm();
  displayItems();
}

function displayItems() {
  const tableBody = document.getElementById("itemTableBody");
  tableBody.innerHTML = "";

  let grandTotal = 0;

  items.forEach((item, index) => {
    grandTotal += item.total;

    let typeText = "";
    let quantityText = "-";
    let unitPriceText = "-";

    if (item.type === "weight") {
      
      quantityText = `${item.quantity} ${item.unitLabel}`;
      unitPriceText = `RM ${item.unitPrice.toFixed(2)} / kg`;
    } else if (item.type === "piece") {
      
      quantityText = `${item.quantity} ${item.unitLabel}`;
      unitPriceText = `RM ${item.unitPrice.toFixed(2)} / piece`;
    } else if (item.type === "deduct") {
      
      quantityText = "-";
      unitPriceText = "-";
    }

    const row = `
      <tr>
        <td>${index + 1}</td>
        <td>${item.name}</td>
        
        <td>${quantityText}</td>
        <td>${unitPriceText}</td>
        <td>RM ${item.total.toFixed(2)}</td>
        <td class="action-column">
          <button class="delete-btn" onclick="deleteItem(${index})">Delete</button>
        </td>
      </tr>
    `;

    tableBody.innerHTML += row;
  });

  document.getElementById("grandTotal").textContent = grandTotal.toFixed(2);
}

function deleteItem(index) {
  items.splice(index, 1);
  displayItems();
}

function clearForm() {
  document.getElementById("itemName").value = "";
  document.getElementById("itemWeight").value = "";
  document.getElementById("itemPricePerKg").value = "";
  document.getElementById("itemPiece").value = "";
  document.getElementById("itemPricePerPiece").value = "";
  document.getElementById("itemPriceDeduct").value = "";
}