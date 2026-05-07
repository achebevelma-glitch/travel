
const createBtn = document.getElementById('create-btn'); 
const usernameInput = document.querySelector('.usn');    
const emailInput = document.querySelector('.eml');       
const passwordInput = document.querySelector('.pswd');  

getProducts()

createBtn.addEventListener('click', (e) => {
    
    e.preventDefault();

    
    if (!usernameInput.value.trim() || !emailInput.value.trim() || !passwordInput.value.trim()) {
        alert("Please fill in all fields.");
        return;
    }

    if (usernameInput.value.trim().length < 3) {
        alert("Username must be at least 3 characters long.");
        return;
    }


    const emailPattern = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i;
    if (!emailPattern.test(emailInput.value.trim())) {
        alert("Please enter a valid email address.");
        return;
    }


    if (passwordInput.value.length < 6) {
        alert("Password must be at least 6 characters for security.");
        return;
    }

    
    alert("Account Created Successfully! Redirecting to landing page...");
    window.location.href = "landing.html"; 
});

const googleBtn = document.querySelector('.gog');
const facebookBtn = document.querySelector('.fob');

googleBtn.addEventListener('click', () => {
    console.log("Redirecting to Google Auth...");
    
});

facebookBtn.addEventListener('click', () => {
    console.log("Redirecting to Facebook Auth...");
});

async function getProducts(){
    try{
        const response = await fetch('http://127.0.0.1:8000/products/')
        const data = await response.json()
    
        let productsDiv = document.getElementById("products")
        data.map((e)=>{
            productsDiv.innerHTML += `<div><strong>${ e?.name}</strong></div>:<div><strong>${ e?.price}</strong></div>
            `
        })
        console.log('Products +++++', data)
    }catch(e){
        console.log('Error from the server',e)
    }
}
