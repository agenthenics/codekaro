

function fetchRandomQuote(){
   fetch('https://dummyjson.com/quotes')
    .then(res => res.json())
    .then( data => {
        const randomIndex = Math.floor(Math.random() * data.quotes.length);
        const randomQuote = data.quotes[randomIndex];
        const resultDiv = document.querySelector('.result');
        resultDiv.innerHTML = `
            <h2 class="text-xl font-bold mb-4">Random Quote</h2>
            <p class="text-gray-700">${randomQuote.quote}</p>
            <p class="text-gray-500 mt-2">- ${randomQuote.author}</p>
        `;
    })
    .catch(error => {
        console.error('Error fetching quote:', error);
    }); 
}
// difference between async/await and promises is that async/await is a more modern and cleaner way to handle asynchronous code,
// while promises are the traditional way of handling asynchronous code in JavaScript.
async function fetchRandomQuotes() {
    let quotes = await fetch('https://dummyjson.com/quotes');
    let data = await quotes.json();
    const randomIndex = Math.floor(Math.random() * data.quotes.length);
    const randomQuote = data.quotes[randomIndex];
    const resultDiv = document.querySelector('.result');
    resultDiv.innerHTML = `
        <h2 class="text-xl font-bold mb-4">Random Quote</h2>
        <p class="text-bold-700 ">${randomQuote.quote}</p>
        <p class="text-gray-500 mt-2">- ${randomQuote.author}</p>
    `;
}

async function fetchRandomUser() {
    try {
        const response = await fetch('https://randomuser.me/api');
        const data = await response.json();
        const user = data.results[0];
        console.log(user);
        
        const userCardContent = document.getElementById('userCardContent');
        userCardContent.innerHTML = `
            <img src="${user.picture.large}" alt="User Picture" class="rounded-full mb-4">
            <h3 class="text-lg font-bold">${user.name.title}.${user.name.first} ${user.name.last}, ${user.dob.age} years old</h3>
            <h3 class="text-lg font-italic">${user.email}, ${user.phone}</h3>
                     
        `;
        let addressDiv = document.createElement('div');
        addressDiv.classList.add('address');
        addressDiv.innerHTML = `<p class="text-gray-700">${user.location.street.number} ${user.location.street.name}, ${user.location.city}, ${user.location.state}, ${user.location.country}</p>`;
        userCardContent.appendChild(addressDiv);
    } catch (error) {
        console.error('Error fetching user:', error);
    }
}

fetchRandomUser();



        