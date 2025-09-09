$(document).ready(function () {
    // Add smooth scrolling to all links
    $("a").on("click", function (event) {
        // Make sure this.hash has a value before overriding default behavior
        if (this.hash !== "") {
            // Prevent default anchor click behavior
            event.preventDefault();

            // Store hash
            var hash = this.hash;

            // Using jQuery's animate() method to add smooth page scroll
            // The optional number (800) specifies the number of milliseconds it takes to scroll to the specified area
            $("html, body").animate(
                {
                    scrollTop: $(hash).offset().top,
                },
                800,
                function () {
                    // Add hash (#) to URL when done scrolling (default click behavior)
                    window.location.hash = hash;
                }
            );
        } // End if
    });
});
// Array to store cart items
let cart = [];

// Function to handle "Add to Cart" button click
function addToCart(foodItem, price) {
    cart.push({ item: foodItem, price: price });
    updateOrderSummary();
}

// Function to update the order summary
function updateOrderSummary() {
    const orderSection = document.querySelector('.order');
    const orderItemsContainer = document.querySelector('.order');
    
    // Clear current order items (if any)
    orderItemsContainer.innerHTML = `
        <h3>My Orders</h3>
        <div class="total">
            <p>Subtotal: $0</p>
            <p>Delivery: Free</p>
            <p>Total: $0</p>
        </div>
        <button class="checkout-btn">Checkout</button>
    `;

    let subtotal = 0;

    // Add each cart item to the order section
    cart.forEach(item => {
        const orderItem = document.createElement('div');
        orderItem.classList.add('order-item');
        orderItem.innerHTML = `
            <p>${item.item}</p>
            <span>$${item.price}</span>
        `;
        orderSection.insertBefore(orderItem, document.querySelector('.total'));
        subtotal += item.price;
    });

    // Update subtotal and total prices
    document.querySelector('.total p:nth-child(1)').innerText = Subtotal: $${subtotal};
    document.querySelector('.total p:nth-child(3)').innerText = Total: $${subtotal};
}

// Add event listeners to the "Add to Cart" buttons
document.querySelectorAll('.food-item button').forEach(button => {
    button.addEventListener('click', function () {
        const foodItem = this.previousElementSibling.previousElementSibling.textContent;
        const price = parseFloat(this.previousElementSibling.textContent.replace('$', ''));
        addToCart(foodItem, price);
    });
});


// Open chatbot when "Chat with Us" button is clicked
openChatbotButton.addEventListener("click", () => {
    chatbotContainer.style.display = "flex";
    openChatbotButton.style.display = "none";
});

// Get the DOM elements
const chatbotContainer = document.getElementById("chatbot-container");
const openChatbotButton = document.getElementById("open-chatbot");
const closeChatbotButton = document.getElementById("close-chatbot");
const sendButton = document.getElementById("send-btn");
const userInput = document.getElementById("user-input");
const chatbotMessages = document.getElementById("chatbot-messages");

// Function to open the chatbot
openChatbotButton.addEventListener("click", () => {
    chatbotContainer.style.display = "flex";  // Show the chatbot
    openChatbotButton.style.display = "none"; // Hide the open button
});

// Function to close the chatbot
closeChatbotButton.addEventListener("click", () => {
    chatbotContainer.style.display = "none";  // Hide the chatbot
    openChatbotButton.style.display = "block"; // Show the open button
});

// Function to handle user messages
function handleUserMessage() {
    const userText = userInput.value.trim(); // Get the user's input text

    if (userText === "") return; // Don't send an empty message

    // Create a div for the user message and append it to the chatbot messages
    const userMessage = document.createElement("div");
    userMessage.classList.add("message", "user-message");
    userMessage.textContent = userText;
    chatbotMessages.appendChild(userMessage);

    // Scroll to the bottom of the chat messages
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

    // Clear the input field after the message is sent
    userInput.value = "";

    // Simulate a bot response after 1 second
    setTimeout(() => {
        const botMessage = document.createElement("div");
        botMessage.classList.add("message", "bot-message");
        botMessage.textContent = generateBotResponse(userText); // Generate a bot response
        chatbotMessages.appendChild(botMessage);

        // Scroll to the bottom of the chat messages after bot response
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }, 1000);
}

// Function to generate a simple bot response
function generateBotResponse(userText) {
    // You can expand this logic to respond differently based on the user's input
    if (userText.toLowerCase().includes("hello")) {
        return "Hello! How can I assist you today?";
    } else if (userText.toLowerCase().includes("help")) {
        return "Sure! What do you need help with?";
    } else {
        return "Thank you for your message! How can I assist you further?";
    }
}

// Send the message when the "Send" button is clicked
sendButton.addEventListener("click", handleUserMessage);

// Send the message when the "Enter" key is pressed in the input field
userInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        handleUserMessage();
    }
});
function scrollLeft() {
  const container = document.querySelector('.dishes');
  container.scrollBy({ left: -300, behavior: 'smooth' });
}

function scrollRight() {
  const container = document.querySelector('.dishes');
  container.scrollBy({ left: 300, behavior: 'smooth' });
}
// Function to scroll left in the Tiffin Items section
function scrollTiffinLeft() {
  const container = document.querySelector('.tiffin-items .dishes');
  container.scrollBy({
    left: -300, // Adjust the scroll distance as needed
    behavior: 'smooth'
  });
}

// Function to scroll right in the Tiffin Items section
function scrollTiffinRight() {
  const container = document.querySelector('.tiffin-items .dishes');
  container.scrollBy({
    left: 300, // Adjust the scroll distance as needed
    behavior: 'smooth'
  });
}

// Function to scroll soups section left
function scrollSoupsLeft() {
  document.querySelector('.soups .dishes').scrollBy({
    left: -200,
    behavior: 'smooth'
  });
}

// Function to scroll soups section right
function scrollSoupsRight() {
  document.querySelector('.soups .dishes').scrollBy({
    left: 200,
    behavior: 'smooth'
  });
}
// Scroll function for Coffee Section
function scrollCoffeeLeft() {
  document.querySelector('.coffee-items .dishes').scrollBy({
    top: 0,
    left: -200,
    behavior: 'smooth'
  });
}

function scrollCoffeeRight() {
  document.querySelector('.coffee-items .dishes').scrollBy({
    top: 0,
    left: 200,
    behavior: 'smooth'
  });
}