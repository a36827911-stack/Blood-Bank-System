document.addEventListener('DOMContentLoaded', () => {
  loadInventory();
  
  const form = document.getElementById('inventory-form');
  form.addEventListener('submit', addInventory);
});

async function loadInventory() {
  try {
    const response = await fetch('/api/inventory');
    const inventory = await response.json();
    displayInventory(inventory);
  } catch (error) {
    console.error('Error loading inventory:', error);
  }
}

function displayInventory(inventory) {
  const tbody = document.querySelector('#inventory-table tbody');
  tbody.innerHTML = '';
  
  inventory.forEach(item => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${item.id}</td>
      <td>${item.blood_type}</td>
      <td>${item.quantity}</td>
      <td>${new Date(item.expiry_date).toLocaleDateString()}</td>
      <td>
        <button onclick="updateQuantity(${item.id}, ${item.quantity})">Update</button>
        <button onclick="deleteInventory(${item.id})">Delete</button>
      </td>
    `;
    tbody.appendChild(row);
  });
}

async function addInventory(event) {
  event.preventDefault();
  
  const blood_type = document.getElementById('blood-type').value;
  const quantity = document.getElementById('quantity').value;
  const expiry_date = document.getElementById('expiry-date').value;
  
  try {
    const response = await fetch('/api/inventory', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ blood_type, quantity, expiry_date })
    });
    
    if (response.ok) {
      document.getElementById('inventory-form').reset();
      loadInventory(); // Refresh the list
    } else {
      console.error('Error adding inventory');
    }
  } catch (error) {
    console.error('Error adding inventory:', error);
  }
}

async function deleteInventory(id) {
  if (confirm('Are you sure you want to delete this inventory item?')) {
    try {
      const response = await fetch(`/api/inventory/${id}`, {
        method: 'DELETE'
      });
      
      if (response.ok) {
        loadInventory(); // Refresh the list
      } else {
        console.error('Error deleting inventory');
      }
    } catch (error) {
      console.error('Error deleting inventory:', error);
    }
  }
}