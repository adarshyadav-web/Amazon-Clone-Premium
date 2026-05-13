document.addEventListener('DOMContentLoaded', () => {
    // 1. Back to Top Functionality
    const backToTop = document.getElementById('back-to-top');
    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // 2. Simulated Cart Counter
    const cartCountElement = document.getElementById('cart-count');
    const cartContainer = document.getElementById('cart-container');
    let cartCount = 0;

    // Add click listeners to product boxes to "add to cart"
    const productBoxes = document.querySelectorAll('.box');
    productBoxes.forEach(box => {
        box.addEventListener('click', (e) => {
            // Prevent if clicking on "See more" link
            if (e.target.tagName === 'A') return;

            cartCount++;
            if (cartCountElement) {
                cartCountElement.textContent = cartCount;
                
                // Simple animation for cart
                if (cartContainer) {
                    cartContainer.style.transform = 'scale(1.2)';
                    setTimeout(() => {
                        cartContainer.style.transform = 'scale(1)';
                    }, 200);
                }
            }
            
            // Optional: Notification toast could be added here
            console.log(`Item added to cart! Total: ${cartCount}`);
        });
    });

    // 3. Search Bar Interactivity
    const searchInput = document.querySelector('.input-search');
    const searchIcon = document.querySelector('.search-icon');
    
    if (searchIcon && searchInput) {
        searchIcon.addEventListener('click', () => {
            const query = searchInput.value.trim();
            if (query) {
                alert(`Searching for: ${query}`);
            } else {
                searchInput.focus();
            }
        });

        // Allow search on Enter key
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                searchIcon.click();
            }
        });
    }

    // 4. Panel "All" menu toggle (Simulated)
    const allMenu = document.querySelector('.all-panel');
    if (allMenu) {
        allMenu.addEventListener('click', () => {
            alert('Side menu coming soon!');
        });
    }
});
