document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const btn = document.querySelector('.login-btn');
    
    // Simple UI interaction
    btn.textContent = 'Signing in...';
    btn.style.opacity = '0.7';
    btn.disabled = true;

    setTimeout(() => {
        alert(`Welcome, ${email}! Login successful (Demo).`);
        btn.textContent = 'Sign In';
        btn.style.opacity = '1';
        btn.disabled = false;
    }, 1500);
});
