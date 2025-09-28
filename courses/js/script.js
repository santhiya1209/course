/*navbar*/
document.addEventListener('DOMContentLoaded', () => {
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const navLinks = document.getElementById('nav-links');
    const navRight = document.querySelector('.navbar-right');

    mobileMenuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        navRight.classList.toggle('active');
    });

    // Handle mobile mega menu click
    const megaMenuLink = document.querySelector('.has-mega-menu > a');
    const megaMenu = document.querySelector('.mega-menu');

    if (megaMenuLink && megaMenu) {
        megaMenuLink.addEventListener('click', (e) => {
            // Only on small screens where the main menu is initially hidden
            if (window.innerWidth <= 768) {
                e.preventDefault();
                megaMenu.style.display = megaMenu.style.display === 'block' ? 'none' : 'block';
            }
        });
    }
});

/*pay*/
document.addEventListener('DOMContentLoaded', () => {
    const makePaymentBtn = document.getElementById('make-payment-btn');
    const payBtn = document.getElementById('pay-btn');
    const popupOverlay = document.getElementById('popup-overlay');
    const popupMessage = document.getElementById('popup-message');
    const closeBtn = document.querySelector('.close-btn');

    function showPopup(message) {
        popupMessage.textContent = message;
        popupOverlay.style.display = 'flex';
    }

    function hidePopup() {
        popupOverlay.style.display = 'none';
    }

    makePaymentBtn.addEventListener('click', () => {
        showPopup('Payment initiated. Thank you for your order!');
    });

    payBtn.addEventListener('click', () => {
        showPopup('Payment successful. Your order has been placed!');
    });

    closeBtn.addEventListener('click', hidePopup);

    window.addEventListener('click', (event) => {
        if (event.target === popupOverlay) {
            hidePopup();
        }
    });
});
/*faq*/
document.addEventListener('DOMContentLoaded', () => {
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const answer = question.nextElementSibling; // Get the next sibling (the answer div)

            // Toggle the 'active' class on the question to change the icon
            question.classList.toggle('active');

            // Toggle the display of the answer
            if (answer.style.display === 'block') {
                answer.style.display = 'none';
            } else {
                answer.style.display = 'block';
            }
        });
    });
});