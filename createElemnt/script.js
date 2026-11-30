// Creating Elements
// Create a simple web page that changes its background color dynamically when a button is clicked.


// Task Instructions:
// Set Up the HTML Structure:

// Create a web page with:

// A heading that says "Click the Button to Change the Background Color!"

// A button labeled "Change Color".
function happy(){
  let body = document.getElementById('dynamicColor');  
  body.style.backgroundColor="lightpink";
}

// function sad(){
//   let body = document.getElementById('dynamicColor');  
//   body.style.backgroundColor="lightGreen";
// }
// Background Color Change:

// When the user clicks the button, change the background color of the page to a random color.

// Use JavaScript to generate random colors dynamically.

// Bonus Task (Optional):
// Display the current color's hex code (e.g., #ff5733) on the page

function colorUpgrade(){
  let body = document.getElementById('dynamicColor');  
  let hexColor = document.getElementById('hexColor');
  let newColor = Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
  newColor = '#'+newColor; 
  body.style.backgroundColor = newColor;  
  hexColor.innerText = newColor; 
}
  

