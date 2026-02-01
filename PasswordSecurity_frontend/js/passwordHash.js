function generateHash(password) {
    // SHA-256 hashing using CryptoJS
    return CryptoJS.SHA256(password).toString();
}