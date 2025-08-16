// Login form handling
function handleLogin(event) {
    event.preventDefault();
    
    const form = event.target;
    const email = form.querySelector('input[type="email"]').value;
    const password = form.querySelector('input[type="password"]').value;
    const rememberMe = form.querySelector('input[type="checkbox"]').checked;
    
    // Basic validation
    if (!email || !password) {
        alert('يرجى ملء جميع الحقول المطلوبة');
        return;
    }
    
    if (!isValidEmail(email)) {
        alert('يرجى إدخال بريد إلكتروني صحيح');
        return;
    }
    
    // Simulate login process
    showLoadingState(form);
    
    setTimeout(() => {
        // Here you would typically make an API call to your backend
        if (simulateLogin(email, password)) {
            // Save user data if remember me is checked
            if (rememberMe) {
                localStorage.setItem('wiqayaUserEmail', email);
            }
            
            // Redirect to home page or dashboard
            window.location.href = 'index.html';
        } else {
            hideLoadingState(form);
            alert('فشل تسجيل الدخول. يرجى التحقق من بياناتك والمحاولة مرة أخرى.');
        }
    }, 2000);
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Simulate login (replace with actual API call)
function simulateLogin(email, password) {
    // This is just for demonstration
    // In a real application, you would make an API call to your backend
    return email === 'admin@wiqaya.com' && password === 'password123';
}

// Show loading state
function showLoadingState(form) {
    const submitBtn = form.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    
    submitBtn.disabled = true;
    submitBtn.textContent = 'جاري تسجيل الدخول...';
    submitBtn.style.opacity = '0.7';
    
    // Store original text for restoration
    submitBtn.setAttribute('data-original-text', originalText);
}

// Hide loading state
function hideLoadingState(form) {
    const submitBtn = form.querySelector('.submit-btn');
    const originalText = submitBtn.getAttribute('data-original-text');
    
    submitBtn.disabled = false;
    submitBtn.textContent = originalText || 'تسجيل الدخول';
    submitBtn.style.opacity = '1';
}

// Load saved email if remember me was checked
document.addEventListener('DOMContentLoaded', function() {
    const savedEmail = localStorage.getItem('wiqayaUserEmail');
    if (savedEmail) {
        const emailInput = document.querySelector('input[type="email"]');
        if (emailInput) {
            emailInput.value = savedEmail;
        }
    }
});

// Form input focus effects
document.addEventListener('DOMContentLoaded', function() {
    const formInputs = document.querySelectorAll('.form-input');
    
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentElement.classList.remove('focused');
            }
        });
    });
});

// Password visibility toggle (optional enhancement)
function togglePasswordVisibility() {
    const passwordInput = document.querySelector('input[type="password"]');
    const toggleBtn = document.querySelector('.password-toggle');
    
    if (passwordInput && toggleBtn) {
        if (passwordInput.type === 'password') {
            passwordInput.type = 'text';
            toggleBtn.innerHTML = '<i class="fas fa-eye-slash"></i>';
        } else {
            passwordInput.type = 'password';
            toggleBtn.innerHTML = '<i class="fas fa-eye"></i>';
        }
    }
}

// Auto-focus on email input when page loads
document.addEventListener('DOMContentLoaded', function() {
    const emailInput = document.querySelector('input[type="email"]');
    if (emailInput) {
        emailInput.focus();
    }
});

// Handle form submission with Enter key
document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const submitBtn = form.querySelector('.submit-btn');
                if (submitBtn && !submitBtn.disabled) {
                    submitBtn.click();
                }
            }
        });
    }
}); 