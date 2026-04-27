document.addEventListener('DOMContentLoaded', () => {
  loadDashboardStats();
  
  // Logout functionality
  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', async () => {
      await fetch('/logout', { method: 'POST' });
      window.location.href = '/login';
    });
  }
});

async function loadDashboardStats() {
  try {
    const [donorsRes, inventoryRes, requestsRes] = await Promise.all([
      fetch('/api/donors'),
      fetch('/api/inventory'),
      fetch('/api/requests')
    ]);

    const donors = await donorsRes.json();
    const inventory = await inventoryRes.json();
    const requests = await requestsRes.json();

    document.getElementById('total-donors').textContent = donors.length;
    document.getElementById('total-units').textContent = inventory.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('pending-requests').textContent = requests.filter(req => req.status === 'pending').length;
  } catch (error) {
    console.error('Error loading dashboard stats:', error);
  }
}