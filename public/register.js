document.getElementById('register-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  const confirmPassword = document.getElementById('confirm-password').value;
  const errorMessage = document.getElementById('error-message');
  const successMessage = document.getElementById('success-message');
  
  // Clear previous messages
  errorMessage.style.display = 'none';
  successMessage.style.display = 'none';
  
  // Frontend validation
  if (username.length < 3) {
    errorMessage.textContent = 'Username must be at least 3 characters';
    errorMessage.style.display = 'block';
    return;
  }
  
  if (password.length < 6) {
    errorMessage.textContent = 'Password must be at least 6 characters';
    errorMessage.style.display = 'block';
    return;
  }
  
  if (password !== confirmPassword) {
    errorMessage.textContent = 'Passwords do not match';
    errorMessage.style.display = 'block';
    return;
  }
  
  try {
    const response = await fetch('/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username, password, confirmPassword }),
    });
    
    const data = await response.json();
    
    if (data.success) {
      successMessage.textContent = data.message;
      successMessage.style.display = 'block';
      document.getElementById('register-form').reset();
      // Redirect to login after 2 seconds
      setTimeout(() => {
        window.location.href = '/login';
      }, 2000);
    } else {
      errorMessage.textContent = data.error;
      errorMessage.style.display = 'block';
    }
  } catch (error) {
    console.error('Registration error:', error);
    errorMessage.textContent = 'An error occurred. Please try again.';
    errorMessage.style.display = 'block';
  }
});