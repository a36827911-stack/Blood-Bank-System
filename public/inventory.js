document.addEventListener('DOMContentLoaded', () => {
  loadInventory();
  
  const form = document.getElementById('inventory-form');
  form.addEventListener('submit', addInventory);
  
  // Logout functionality
  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', async () => {
      await fetch('/logout', { method: 'POST' });
      window.location.href = '/login';
    });
  }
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

async function updateQuantity(id, currentQuantity) {
  const newQuantity = prompt('Enter new quantity:', currentQuantity);
  
  if (newQuantity === null) return; // User cancelled
  
  const quantity = parseInt(newQuantity);
  if (isNaN(quantity) || quantity < 0) {
    alert('Please enter a valid quantity (0 or greater)');
    return;
  }
  
  try {
    const response = await fetch(`/api/inventory/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ quantity })
    });
    
    if (response.ok) {
      loadInventory(); // Refresh the list
    } else {
      const error = await response.json();
      alert('Error updating inventory: ' + (error.error || 'Unknown error'));
    }
  } catch (error) {
    console.error('Error updating inventory:', error);
    alert('Error updating inventory. Please try again.');
  }
}