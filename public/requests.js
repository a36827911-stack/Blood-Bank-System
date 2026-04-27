document.addEventListener('DOMContentLoaded', () => {
  loadRequests();
  
  const form = document.getElementById('request-form');
  form.addEventListener('submit', addRequest);
  
  // Logout functionality
  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', async () => {
      await fetch('/logout', { method: 'POST' });
      window.location.href = '/login';
    });
  }
});

async function loadRequests() {
  try {
    const response = await fetch('/api/requests');
    const requests = await response.json();
    displayRequests(requests);
  } catch (error) {
    console.error('Error loading requests:', error);
  }
}

function displayRequests(requests) {
  const tbody = document.querySelector('#requests-table tbody');
  tbody.innerHTML = '';
  
  requests.forEach(request => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${request.id}</td>
      <td>${request.hospital_name}</td>
      <td>${request.blood_type}</td>
      <td>${request.quantity}</td>
      <td>${request.status}</td>
      <td>${request.contact}</td>
      <td>
        ${request.status === 'pending' ? `<button onclick="updateStatus(${request.id}, 'approved')">Approve</button>
        <button onclick="updateStatus(${request.id}, 'rejected')">Reject</button>` : ''}
        <button onclick="deleteRequest(${request.id})">Delete</button>
      </td>
    `;
    tbody.appendChild(row);
  });
}

async function addRequest(event) {
  event.preventDefault();
  
  const hospital_name = document.getElementById('hospital-name').value;
  const blood_type = document.getElementById('blood-type').value;
  const quantity = document.getElementById('quantity').value;
  const contact = document.getElementById('contact').value;
  
  try {
    const response = await fetch('/api/requests', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ hospital_name, blood_type, quantity, contact })
    });
    
    if (response.ok) {
      document.getElementById('request-form').reset();
      loadRequests(); // Refresh the list
    } else {
      console.error('Error adding request');
    }
  } catch (error) {
    console.error('Error adding request:', error);
  }
}

async function deleteRequest(id) {
  if (confirm('Are you sure you want to delete this request?')) {
    try {
      const response = await fetch(`/api/requests/${id}`, {
        method: 'DELETE'
      });
      
      if (response.ok) {
        loadRequests(); // Refresh the list
      } else {
        console.error('Error deleting request');
      }
    } catch (error) {
      console.error('Error deleting request:', error);
    }
  }
}

async function updateStatus(id, status) {
  try {
    const response = await fetch(`/api/requests/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ status })
    });
    
    if (response.ok) {
      loadRequests(); // Refresh the list
    } else {
      console.error('Error updating request status');
    }
  } catch (error) {
    console.error('Error updating request status:', error);
  }
}