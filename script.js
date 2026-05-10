// CSP451 CheckPoint 1 — JavaScript
// Author: Alireza Mirzaei (amirzaei7)

console.log('Welcome to CSP451 CheckPoint 1!');
console.log('Author: Alireza Mirzaei | Seneca ID: amirzaei7');

/**
 * Logs the current date and time to the console.
 */
function displayDateTime() {
    const now = new Date();
    console.log('Page loaded at:', now.toLocaleString('en-CA', { timeZone: 'America/Toronto' }));
}

// Call the function on page load
displayDateTime();
