function validateEmail(email){
    return email.includes("@") && email.includes(".");
}

async function fetchUser() {
    return { name: "John"};
    
}

function withdraw(balance, amount) {
    if (amount > balance){
        throw new Error("Insufficient funds");
    }
    return balance - amount; 
}