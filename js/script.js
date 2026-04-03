// 1. Target the actual INPUT elements by their classes
const createBtn = document.getElementById('create-btn'); // Matches id="create-btn"
const usernameInput = document.querySelector('.usn');    // Target input, not the div
const emailInput = document.querySelector('.eml');       // Target input, not the div
const passwordInput = document.querySelector('.pswd');    // Target input, not the div

createBtn.addEventListener('click', (e) => {
    // Prevent default form behavior if necessary
    e.preventDefault();

    // 1. Basic check: Are fields empty?
    if (!usernameInput.value.trim() || !emailInput.value.trim() || !passwordInput.value.trim()) {
        alert("Please fill in all fields.");
        return;
    }

    // 2. Validate Username (at least 3 characters)
    if (usernameInput.value.trim().length < 3) {
        alert("Username must be at least 3 characters long.");
        return;
    }

    // 3. Validate Email format using Regex
    const emailPattern = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i;
    if (!emailPattern.test(emailInput.value.trim())) {
        alert("Please enter a valid email address.");
        return;
    }

    // 4. Validate Password (at least 6 characters)
    if (passwordInput.value.length < 6) {
        alert("Password must be at least 6 characters for security.");
        return;
    }

    // 5. Success!
    alert("Account Created Successfully! Redirecting to landing page...");
    window.location.href = "landing.html"; 
});

const googleBtn = document.querySelector('.gog');
const facebookBtn = document.querySelector('.fob');

googleBtn.addEventListener('click', () => {
    console.log("Redirecting to Google Auth...");
    // You would usually call a Firebase or Auth0 function here
});

facebookBtn.addEventListener('click', () => {
    console.log("Redirecting to Facebook Auth...");
});
