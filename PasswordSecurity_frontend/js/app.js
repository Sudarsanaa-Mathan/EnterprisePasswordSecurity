// ==============================
// Password Strength Check
// ==============================
function checkPassword() {
    const password = document.getElementById("password").value;
    const result = document.getElementById("strengthResult");

    if (password === "") {
        result.textContent = "Please enter a password.";
        result.style.color = "#dc2626";
        return;
    }

    const strength = checkStrength(password);
    result.textContent = "Password Strength: " + strength;

    if (strength === "Weak") {
        result.style.color = "#dc2626";
    } else if (strength === "Medium") {
        result.style.color = "#d97706";
    } else {
        result.style.color = "#16a34a";
    }
}

// ==============================
// Hash Password (SHA-256)
// ==============================
function hashPassword() {
    const password = document.getElementById("password").value;
    const strength = checkStrength(password);
    const output = document.getElementById("hashOutput");

    if (password === "") {
        alert("Enter a password first");
        return;
    }

    if (strength !== "Strong") {
        alert("Password must be STRONG before hashing");
        return;
    }

    const hash = generateHash(password);
    output.value = hash;
}

// ==============================
// Copy Hash to Clipboard
// ==============================
function copyHash() {
    const hash = document.getElementById("hashOutput").value;

    if (!hash) {
        alert("No hash to copy");
        return;
    }

    navigator.clipboard.writeText(hash);
    alert("Hash copied to clipboard");
}

// ==============================
// Verify Password Against Hash
// ==============================
function verifyPassword() {
    const password = document.getElementById("verifyPassword").value;
    const existingHash = document.getElementById("verifyHash").value;
    const result = document.getElementById("verifyResult");

    if (password === "" || existingHash === "") {
        result.textContent = "Please enter both password and hash.";
        result.style.color = "#dc2626";
        return;
    }

    const newHash = generateHash(password);

    if (newHash === existingHash.trim()) {
        result.textContent = "Password matches the hash ✔";
        result.style.color = "#16a34a";
    } else {
        result.textContent = "Password does NOT match the hash ✖";
        result.style.color = "#dc2626";
    }
}