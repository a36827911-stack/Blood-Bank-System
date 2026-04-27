document.addEventListener('DOMContentLoaded', () => {
  loadDonors();
  
  const form = document.getElementById('donor-form');
  form.addEventListener('submit', addDonor);
  
  // Logout functionality
  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', async () => {
      await fetch('/logout', { method: 'POST' });
      window.location.href = '/login';
    });
  }
});

async function loadDonors() {
  try {
    const response = await fetch('/api/donors');
    const donors = await response.json();
    displayDonors(donors);
  } catch (error) {
    console.error('Error loading donors:', error);
  }
}

async function addDonor(event) {
  event.preventDefault();
  
  const name = document.getElementById('name').value;
  const blood_type = document.getElementById('blood-type').value;
  const contact = document.getElementById('contact').value;
  
  try {
    const response = await fetch('/api/donors', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ name, blood_type, contact })
    });
    
    if (response.ok) {
      document.getElementById('donor-form').reset();
      loadDonors(); // Refresh the list
    } else {
      console.error('Error adding donor');
    }
  } catch (error) {
    console.error('Error adding donor:', error);
  }
}

function displayDonors(donors) {
  const tbody = document.querySelector('#donors-table tbody');
  tbody.innerHTML = '';
  
  donors.forEach(donor => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${donor.id}</td>
      <td>${donor.name}</td>
      <td>${donor.blood_type}</td>
      <td>${donor.contact}</td>
      <td>${new Date(donor.created_at).toLocaleDateString()}</td>
      <td><button onclick="deleteDonor(${donor.id})">Delete</button></td>
    `;
    tbody.appendChild(row);
  });
}

async function deleteDonor(id) {
  if (confirm('Are you sure you want to delete this donor?')) {
    try {
      const response = await fetch(`/api/donors/${id}`, {
        method: 'DELETE'
      });
      
      if (response.ok) {
        loadDonors(); // Refresh the list
      } else {
        console.error('Error deleting donor');
      }
    } catch (error) {
      console.error('Error deleting donor:', error);
    }
  }
}