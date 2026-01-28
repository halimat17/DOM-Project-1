// Shopping Cart Application
document.addEventListener('DOMContentLoaded', function() {
    console.log('Shopping cart initialized');
    
    // Get DOM elements
    const productCards = document.querySelectorAll('.card');
    const totalElement = document.querySelector('.total');
    const emptyCartMessage = document.createElement('div');
    const resetCartBtn = document.getElementById('resetCart');
    
    // Create empty cart message
    emptyCartMessage.className = 'empty-cart-message';
    emptyCartMessage.innerHTML = `
        <i class="fas fa-shopping-cart"></i>
        <h4>Your cart is empty</h4>
        <p>Add items to your cart to see them here</p>
    `;
    document.querySelector('.shopping-card-container').appendChild(emptyCartMessage);
    
    // Initialize each product card
    productCards.forEach((card, index) => {
        console.log(`Initializing product card ${index + 1}`);
        
        // Find elements within this card
        const quantityElement = card.querySelector('.quantity');
        const plusBtn = card.querySelector('.fa-plus-circle');
        const minusBtn = card.querySelector('.fa-minus-circle');
        const deleteBtn = card.querySelector('.fa-trash-alt');
        const likeBtn = card.querySelector('.fa-heart');
        const unitPriceElement = card.querySelector('.unit-price');
        
        // Initialize quantity to 0
        quantityElement.textContent = '0';
        
        // Store unit price as data attribute for easy access
        const unitPriceText = unitPriceElement.textContent;
        const unitPrice = parseFloat(unitPriceText.replace('$', '').trim());
        card.dataset.unitPrice = unitPrice;
        
        // Plus button click handler
        plusBtn.addEventListener('click', function() {
            console.log('Plus button clicked');
            increaseQuantity(card);
        });
        
        // Minus button click handler
        minusBtn.addEventListener('click', function() {
            console.log('Minus button clicked');
            decreaseQuantity(card);
        });
        
        // Delete button click handler
        deleteBtn.addEventListener('click', function() {
            console.log('Delete button clicked');
            deleteProduct(card);
        });
        
        // Like button click handler
        likeBtn.addEventListener('click', function() {
            console.log('Like button clicked');
            toggleLike(likeBtn);
        });
    });
    
    // Initialize total price
    updateTotalPrice();
    
    // Initialize reset cart button if exists
    if (resetCartBtn) {
        resetCartBtn.addEventListener('click', function() {
            console.log('Reset cart clicked');
            resetCart();
        });
    }
    
    // Function to increase quantity
    function increaseQuantity(card) {
        const quantityElement = card.querySelector('.quantity');
        let currentQuantity = parseInt(quantityElement.textContent);
        currentQuantity++;
        quantityElement.textContent = currentQuantity;
        updateTotalPrice();
        
        // Add visual feedback
        quantityElement.style.color = '#28a745';
        quantityElement.style.transform = 'scale(1.3)';
        setTimeout(() => {
            quantityElement.style.color = '#333';
            quantityElement.style.transform = 'scale(1)';
        }, 200);
    }
    
    // Function to decrease quantity
    function decreaseQuantity(card) {
        const quantityElement = card.querySelector('.quantity');
        let currentQuantity = parseInt(quantityElement.textContent);
        
        if (currentQuantity > 0) {
            currentQuantity--;
            quantityElement.textContent = currentQuantity;
            updateTotalPrice();
            
            // Add visual feedback
            quantityElement.style.color = '#dc3545';
            quantityElement.style.transform = 'scale(1.3)';
            setTimeout(() => {
                quantityElement.style.color = '#333';
                quantityElement.style.transform = 'scale(1)';
            }, 200);
        }
    }
    
    // Function to delete product
    function deleteProduct(card) {
        const cardBody = card.closest('.card-body');
        if (cardBody) {
            // Add fade out animation
            cardBody.style.opacity = '0';
            cardBody.style.transform = 'translateX(-100px)';
            cardBody.style.transition = 'all 0.5s ease';
            
            console.log('Removing product');
            
            // Remove after animation completes
            setTimeout(() => {
                cardBody.remove();
                updateTotalPrice();
                checkEmptyCart();
            }, 500);
        }
    }
    
    // Function to toggle like status
    function toggleLike(likeBtn) {
        // Toggle the 'liked' class
        likeBtn.classList.toggle('liked');
        
        // Add animation
        likeBtn.style.transform = 'scale(1.5)';
        setTimeout(() => {
            likeBtn.style.transform = 'scale(1)';
        }, 300);
        
        // Show feedback
        if (likeBtn.classList.contains('liked')) {
            console.log('Product liked');
        } else {
            console.log('Product unliked');
        }
    }
    
    // Function to update total price
    function updateTotalPrice() {
        const remainingCards = document.querySelectorAll('.card');
        let totalPrice = 0;
        
        console.log(`Calculating total for ${remainingCards.length} products`);
        
        remainingCards.forEach(card => {
            const quantityElement = card.querySelector('.quantity');
            const quantity = parseInt(quantityElement.textContent);
            const unitPrice = parseFloat(card.dataset.unitPrice);
            
            totalPrice += quantity * unitPrice;
        });
        
        // Update total price display
        totalElement.textContent = totalPrice.toFixed(2) + ' $';
        
        // Update navbar total if it exists
        const totalNav = document.querySelector('.total-nav');
        if (totalNav) {
            totalNav.textContent = totalPrice.toFixed(2) + ' $';
        }
        
        // Add animation to total
        totalElement.style.color = '#0d6efd';
        totalElement.style.transform = 'scale(1.1)';
        setTimeout(() => {
            totalElement.style.transform = 'scale(1)';
        }, 200);
        
        console.log(`Total price: $${totalPrice.toFixed(2)}`);
    }
    
    // Function to check if cart is empty
    function checkEmptyCart() {
        const remainingCards = document.querySelectorAll('.card');
        const listProducts = document.querySelector('.list-products');
        
        if (remainingCards.length === 0) {
            emptyCartMessage.style.display = 'block';
            listProducts.style.display = 'none';
            console.log('Cart is empty');
        } else {
            emptyCartMessage.style.display = 'none';
            listProducts.style.display = 'grid';
        }
    }
    
    // Function to reset cart
    function resetCart() {
        console.log('Resetting cart');
        
        // Reload the page to reset everything
        location.reload();
    }
    
    // Initial check for empty cart
    checkEmptyCart();
});