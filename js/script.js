// // Function to fetch data from Google Sheets through backend
function fetchContent() {
    // Skip fetch if not needed or causing CORS issues
    return;
    
    fetch('https://ashfantastic.vercel.app/api/server') // Make a request to backend API
        .then(response => response.json())
        .then(data => {
            const rows = data.data;

            // Loop through each row and populate the content
            rows.forEach((row, index) => {
                const pageName = row[0];
                const content = row[1];
                const description = row[2];
                const imageURL = row[3];

                if (pageName === 'Home') {
                    populatePage('homepage', content, description, imageURL);
                } else if (pageName === 'About Us') {
                    populatePage('about', content, description, imageURL);
                } else if (pageName === 'Contact Us') {
                    populatePage('contact', content, description, imageURL);
                } else if (pageName.startsWith('Product')) {
                    const productIndex = parseInt(pageName.replace('Product', '')) - 1; // Extract product index
                    populateProductDiv(productIndex, content, description, imageURL);
                }
            });
        })
        .catch(error => {
            console.error('Error fetching Google Sheets data:', error);

            // Set a default error message for pages that don't have static content
            // Skip 'about' and 'products' as they have static HTML content
            ['homepage', 'contact'].forEach(page => {
                populatePage(page, 'Sorry, content failed to load.', 'Sorry, content failed to load.', '');
            });

            // Products have static HTML content, so no fallback needed
        });
}


// Helper function to populate content for a page
function populatePage(pagePrefix, content, description, imageURL) {
    const titleElement = document.getElementById(`${pagePrefix}-title`);
    const descriptionElement = document.getElementById(`${pagePrefix}-description`);
    const imageElement = document.getElementById(`${pagePrefix}-image`);

    if (titleElement) {
        titleElement.innerText = content; // Populate title
    }

    if (descriptionElement) {
        descriptionElement.innerText = description; // Populate description
    }

    if (imageElement) {
        if (imageURL) {
            console.log(`Setting image for ${pagePrefix}: ${imageURL}`);
            imageElement.src = imageURL; // Populate image from the fetched URL
            imageElement.onerror = function () {
                console.error(`Failed to load image for ${pagePrefix}: ${imageURL}`);
                imageElement.src = getPageFallbackImage(pagePrefix); // Set specific fallback image for each page
            };
        } else {
            console.warn(`Image URL is missing for ${pagePrefix}. Using fallback image.`);
            imageElement.src = getPageFallbackImage(pagePrefix); // Set specific fallback image for each page
        }
    }
}

// Function to return specific fallback images for each page
function getPageFallbackImage(pagePrefix) {
    const fallbackImages = {
        // homepage: '../assets/pexels-polina-tankilevitch-3872350.jpg', // Fallback for homepage
        about: '../assets/pexels-polina-tankilevitch-3872350.jpg'        // Fallback for about page
        // contact: '../assets/pexels-contact-image.jpg'              // Fallback for contact page
    };

    return fallbackImages[pagePrefix]; // Default fallback if pagePrefix is not found
}

// Function to populate existing product divs
function populateProductDiv(productIndex, title, description, imageURL) {
    const productDiv = document.querySelectorAll('.productdiv')[productIndex];

    if (productDiv) {
        const titleElement = productDiv.querySelector(`#product${productIndex + 1}-title`);
        const descriptionElement = productDiv.querySelector(`#product${productIndex + 1}-description`);
        const imageElement = productDiv.querySelector(`#product${productIndex + 1}-image`);

        if (titleElement) {
            titleElement.innerText = title; // Populate product title
        }

        if (descriptionElement) {
            descriptionElement.innerText = description; // Populate product description
        }

        if (imageElement) {
            if (imageURL) {
                console.log(`Setting image for Product ${productIndex + 1}: ${imageURL}`);
                imageElement.src = imageURL; // Populate image from the fetched URL
                imageElement.onerror = function () {
                    console.error(`Failed to load image for Product ${productIndex + 1}: ${imageURL}`);
                    imageElement.src = getFallbackImage(productIndex); // Static fallback for each product
                };
            } else {
                console.warn(`Image URL is missing for Product ${productIndex + 1}. Using fallback image.`);
                imageElement.src = getFallbackImage(productIndex); // Static fallback for each product
            }
        }
    } else {
        console.error(`Product div for index ${productIndex} not found.`);
    }
}

// Function to return specific fallback images for each product
function getFallbackImage(productIndex) {
    const fallbackImages = [
        '../assets/WhatsApp Image 2024-12-04 at 11.45.15.jpeg', // Fallback for Product 1
        '../assets/WhatsApp Image 2024-12-05 at 06.33.27.jpeg',         // Fallback for Product 2
        '../assets/pexels-polina-tankilevitch-3872350.jpg',          // Fallback for Product 3
        '../assets/breakfast-cereal-7337357_1280.jpg'          // Fallback for Product 4
    ];

    return fallbackImages[productIndex]; // Default fallback if index is out of range
}

// Fetch the content and initialize everything when the page loads
document.addEventListener('DOMContentLoaded', function() {
    // Fetch content - wrapped in try-catch to prevent blocking
    try {
        fetchContent();
    } catch (error) {
        console.log('Content fetch skipped:', error);
    }

    // Swiper js - only initialize if swiper container exists and Swiper is available
    const swiperContainer = document.querySelector('.mySwiper');
    if (swiperContainer && typeof Swiper !== 'undefined') {
        try {
            var swiper = new Swiper(".mySwiper", {
                spaceBetween: 30,
                centeredSlides: true,
                autoplay: {
                    delay: 3000,
                    disableOnInteraction: false,
                },
                pagination: {
                    el: ".swiper-pagination",
                    clickable: true,
                },
                navigation: {
                    nextEl: ".swiper-button-next",
                    prevEl: ".swiper-button-prev",
                },
            });
        } catch (error) {
            console.log('Swiper initialization skipped:', error);
        }
    }

    // Scroll to Top functionality
    const scrollToTopBtn = document.getElementById('scrollToTop');
    if (scrollToTopBtn) {
        // Show button when user scrolls down 200px from the top
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 200) {
                scrollToTopBtn.classList.add('show');
            } else {
                scrollToTopBtn.classList.remove('show');
            }
        });

        // Scroll to top when button is clicked
        scrollToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Hamburger Menu Toggle
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            navLinks.classList.toggle('active');
        });

        // Close menu when clicking on a link
        const navLinkItems = navLinks.querySelectorAll('a');
        navLinkItems.forEach(link => {
            link.addEventListener('click', function() {
                navLinks.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!navLinks.contains(event.target) && !hamburger.contains(event.target)) {
                navLinks.classList.remove('active');
            }
        });
    }
});
  