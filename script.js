// DOM elements
const form = document.getElementById('applicationForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const classSelect = document.getElementById('class');
const collegeInput = document.getElementById('college');
const submitBtn = document.querySelector('.submit-btn');
const successMessage = document.getElementById('successMessage');

// Error message elements
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const classError = document.getElementById('classError');
const collegeError = document.getElementById('collegeError');

// Validation patterns
const namePattern = /^[A-Za-z\s]+$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Real-time validation functions
function validateName() {
    const name = nameInput.value.trim();
    
    if (!name) {
        showError(nameInput, nameError, 'Name is required.');
        return false;
    }
    
    if (!namePattern.test(name)) {
        showError(nameInput, nameError, 'Name should only contain alphabetic characters.');
        return false;
    }
    
    showSuccess(nameInput, nameError);
    return true;
}

function validateEmail() {
    const email = emailInput.value.trim();
    
    if (!email) {
        showError(emailInput, emailError, 'Email is required.');
        return false;
    }
    
    if (!emailPattern.test(email)) {
        showError(emailInput, emailError, 'Please enter a valid email address.');
        return false;
    }
    
    showSuccess(emailInput, emailError);
    return true;
}

function validatePassword() {
    const password = passwordInput.value;
    
    if (!password) {
        showError(passwordInput, passwordError, 'Password is required.');
        return false;
    }
    
    if (password.length < 8) {
        showError(passwordInput, passwordError, 'Password must be at least 8 characters long.');
        return false;
    }
    
    showSuccess(passwordInput, passwordError);
    return true;
}

function validateClass() {
    const selectedClass = classSelect.value;
    
    if (!selectedClass) {
        showError(classSelect, classError, 'Please select a class.');
        return false;
    }
    
    showSuccess(classSelect, classError);
    return true;
}

function validateCollege() {
    const college = collegeInput.value.trim();
    
    if (!college) {
        showError(collegeInput, collegeError, 'College name is required.');
        return false;
    }
    
    if (college.length < 2) {
        showError(collegeInput, collegeError, 'College name must be at least 2 characters long.');
        return false;
    }
    
    showSuccess(collegeInput, collegeError);
    return true;
}

// Helper functions for showing validation states
function showError(input, errorElement, message) {
    input.classList.remove('valid');
    input.classList.add('invalid');
    errorElement.textContent = message;
    errorElement.style.display = 'block';
}

function showSuccess(input, errorElement) {
    input.classList.remove('invalid');
    input.classList.add('valid');
    errorElement.textContent = '';
    errorElement.style.display = 'none';
}

// Real-time validation event listeners
nameInput.addEventListener('blur', validateName);
nameInput.addEventListener('input', function() {
    if (this.value.trim()) {
        validateName();
    }
});

emailInput.addEventListener('blur', validateEmail);
emailInput.addEventListener('input', function() {
    if (this.value.trim()) {
        validateEmail();
    }
});

passwordInput.addEventListener('blur', validatePassword);
passwordInput.addEventListener('input', function() {
    if (this.value) {
        validatePassword();
    }
});

classSelect.addEventListener('change', validateClass);

collegeInput.addEventListener('blur', validateCollege);
collegeInput.addEventListener('input', function() {
    if (this.value.trim()) {
        validateCollege();
    }
});

// Form submission handler
form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Validate all fields
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    const isClassValid = validateClass();
    const isCollegeValid = validateCollege();
    
    // Check if all validations pass
    if (isNameValid && isEmailValid && isPasswordValid && isClassValid && isCollegeValid) {
        // Show loading state
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
        
        // Send data to Flask backend
    fetch("http://127.0.0.1:5000/submit-form", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        password: passwordInput.value,
        class: classSelect.value,
        college: collegeInput.value.trim()
    })
})
.then(response => response.json())
.then(result => {
    // Remove loading state
    submitBtn.classList.remove('loading');
    submitBtn.disabled = false;

    if (result.message) {
        // Hide the form
        form.style.display = 'none';
        // Show success message
        successMessage.textContent = result.message;
        successMessage.style.display = 'block';
    } else if (result.error) {
        alert("Error: " + result.error);
    }
})
.catch(error => {
    submitBtn.classList.remove('loading');
    submitBtn.disabled = false;
    alert("Network error: " + error);
});

    } else {
        // Scroll to first error
        const firstError = document.querySelector('.invalid');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            firstError.focus();
        }
    }
});

// Function to clear all validation states
function clearValidationStates() {
    const inputs = [nameInput, emailInput, passwordInput, classSelect, collegeInput];
    const errors = [nameError, emailError, passwordError, classError, collegeError];
    
    inputs.forEach(input => {
        input.classList.remove('valid', 'invalid');
    });
    
    errors.forEach(error => {
        error.textContent = '';
        error.style.display = 'none';
    });
}

// Prevent form submission on Enter key for better UX
form.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && e.target.type !== 'submit') {
        e.preventDefault();
        const formElements = Array.from(form.elements);
        const currentIndex = formElements.indexOf(e.target);
        const nextElement = formElements[currentIndex + 1];
        
        if (nextElement && nextElement.type !== 'submit') {
            nextElement.focus();
        }
    }
});

// Add some interactive feedback
document.addEventListener('DOMContentLoaded', function() {
    // Add focus ring animation
    const inputs = document.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.02)';
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
        });
    });
});