document.getElementById('login-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  
  try {
    const response = await fetch('/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username, password }),
    });
    
    const data = await response.json();
    if (data.success) {
      window.location.href = '/';
    } else {
      document.getElementById('error-message').textContent = data.error;
      document.getElementById('error-message').style.display = 'block';
    }
  } catch (error) {
    console.error('Login error:', error);
    document.getElementById('error-message').textContent = 'An error occurred. Please try again.';
    document.getElementById('error-message').style.display = 'block';
  }
});