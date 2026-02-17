let username = "  Pau  ";
let formattedUsername = "";
let message = "";

// Remove spaces at start and end
username = username.trim();
console.log(username);

// Convert to lowercase
formattedUsername = username.toLowerCase();

// Validate length
if (formattedUsername.length < 5) {
  message = "Username must be at least 5 characters.";
} else {
  message = "Formatted Username: " + formattedUsername;
}

console.log(message);
