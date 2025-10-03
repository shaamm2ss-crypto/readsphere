// ReadSphere JavaScript functionality

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Initialize the application
function initializeApp() {
    setupSearchFunctionality();
    setupSmoothScrolling();
    setupGenreInteractions();
    setupQuoteAnimations();
    setupMobileMenu();
    setupScrollAnimations();
}

// Search functionality
function setupSearchFunctionality() {
    const searchInput = document.querySelector('.search-input');
    const searchBox = document.querySelector('.search-box');
    
    if (searchInput) {
        // Add focus/blur effects
        searchInput.addEventListener('focus', function() {
            searchBox.style.boxShadow = '0 6px 25px rgba(231, 76, 60, 0.2)';
            searchBox.style.transform = 'translateY(-2px)';
        });
        
        searchInput.addEventListener('blur', function() {
            searchBox.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
            searchBox.style.transform = 'translateY(0)';
        });
        
        // Search functionality
        searchInput.addEventListener('input', function(e) {
            const query = e.target.value.toLowerCase();
            if (query.length > 2) {
                performSearch(query);
            }
        });
        
        // Enter key search
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const query = e.target.value;
                if (query.trim()) {
                    performSearch(query);
                }
            }
        });
    }
}

// Perform search (mock implementation)
function performSearch(query) {
    console.log('Searching for:', query);
    // In a real application, this would make an API call
    // For now, we'll just show a loading state
    showSearchResults(query);
}

// Show search results (mock)
function showSearchResults(query) {
    // Create a simple results display
    const searchContainer = document.querySelector('.search-container');
    let resultsDiv = document.querySelector('.search-results');
    
    if (!resultsDiv) {
        resultsDiv = document.createElement('div');
        resultsDiv.className = 'search-results';
        searchContainer.appendChild(resultsDiv);
    }
    
    resultsDiv.innerHTML = `
        <div class="search-results-content">
            <h3>Search results for "${query}"</h3>
            <p>Found 0 results. This is a demo - in a real app, this would show actual book results.</p>
        </div>
    `;
    
    // Hide results after 3 seconds
    setTimeout(() => {
        if (resultsDiv) {
            resultsDiv.remove();
        }
    }, 3000);
}

// Smooth scrolling for navigation links
function setupSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Genre card interactions
function setupGenreInteractions() {
    const genreCards = document.querySelectorAll('.genre-card');
    
    genreCards.forEach(card => {
        card.addEventListener('click', function() {
            const genre = this.textContent.trim();
            console.log('Selected genre:', genre);
            
            // Add visual feedback
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // In a real app, this would filter books by genre
            showGenreBooks(genre);
        });
    });
}

// Show books for selected genre (mock)
function showGenreBooks(genre) {
    console.log(`Showing books for genre: ${genre}`);
    // In a real application, this would filter and display books
}

// Quote animations and interactions
function setupQuoteAnimations() {
    const quoteCards = document.querySelectorAll('.quote-card');
    
    quoteCards.forEach((card, index) => {
        // Stagger animation
        card.style.animationDelay = `${index * 0.1}s`;
        
        // Add click to share functionality
        card.addEventListener('click', function() {
            const quote = this.querySelector('blockquote').textContent;
            const author = this.querySelector('cite').textContent;
            
            if (navigator.share) {
                navigator.share({
                    title: 'Inspirational Quote from ReadSphere',
                    text: `${quote} ${author}`,
                    url: window.location.href
                });
            } else {
                // Fallback: copy to clipboard
                copyToClipboard(`${quote} ${author}`);
                showNotification('Quote copied to clipboard!');
            }
        });
    });
}

// Copy to clipboard utility
function copyToClipboard(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text);
    } else {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
    }
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #e74c3c;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Mobile menu functionality
function setupMobileMenu() {
    // Create mobile menu button
    const navContainer = document.querySelector('.nav-container');
    const navMenu = document.querySelector('.nav-menu');
    
    if (window.innerWidth <= 768) {
        const menuButton = document.createElement('button');
        menuButton.className = 'mobile-menu-btn';
        menuButton.innerHTML = '<i class="fas fa-bars"></i>';
        menuButton.style.cssText = `
            display: block;
            background: none;
            border: none;
            font-size: 1.5rem;
            color: #333;
            cursor: pointer;
        `;
        
        navContainer.appendChild(menuButton);
        
        // Toggle mobile menu
        menuButton.addEventListener('click', function() {
            navMenu.classList.toggle('mobile-menu-open');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navContainer.contains(e.target)) {
                navMenu.classList.remove('mobile-menu-open');
            }
        });
    }
}

// Scroll animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.feature-card, .quote-card, .list-card, .award-category');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Book list interactions
function setupBookListInteractions() {
    const listCards = document.querySelectorAll('.list-card');
    
    listCards.forEach(card => {
        card.addEventListener('click', function() {
            const listTitle = this.querySelector('h3').textContent;
            console.log('Selected list:', listTitle);
            
            // Add visual feedback
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
}

// Award category interactions
function setupAwardInteractions() {
    const awardCategories = document.querySelectorAll('.award-category');
    
    awardCategories.forEach(category => {
        category.addEventListener('click', function() {
            const awardName = this.textContent.trim();
            console.log('Selected award category:', awardName);
            
            // Add visual feedback
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
}

// Initialize additional interactions
document.addEventListener('DOMContentLoaded', function() {
    setupBookListInteractions();
    setupAwardInteractions();
});

// Add CSS for mobile menu
const mobileMenuCSS = `
    @media (max-width: 768px) {
        .nav-menu {
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: white;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
            flex-direction: column;
            padding: 1rem;
            transform: translateY(-100%);
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
        }
        
        .nav-menu.mobile-menu-open {
            transform: translateY(0);
            opacity: 1;
            visibility: visible;
        }
        
        .mobile-menu-btn {
            display: block !important;
        }
    }
    
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;

// Inject mobile menu CSS
const style = document.createElement('style');
style.textContent = mobileMenuCSS;
document.head.appendChild(style);

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Add scroll-to-top functionality
function addScrollToTop() {
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollToTopBtn.className = 'scroll-to-top';
    scrollToTopBtn.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: #e74c3c;
        color: white;
        border: none;
        border-radius: 50%;
        width: 50px;
        height: 50px;
        font-size: 1.2rem;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 1000;
    `;
    
    document.body.appendChild(scrollToTopBtn);
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', debounce(() => {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.style.opacity = '1';
            scrollToTopBtn.style.visibility = 'visible';
        } else {
            scrollToTopBtn.style.opacity = '0';
            scrollToTopBtn.style.visibility = 'hidden';
        }
    }, 100));
    
    // Scroll to top when clicked
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Initialize scroll-to-top
addScrollToTop();

// Book details function
function openDetails() {
    alert('Book Details:\n\nTitle: THE FORGOTTEN SCIENTISTS WHO CHANGED THE WORLD\nAuthor: DR. AMJAD WAFA\nSubtitle: Rediscovering a Lost Legacy\n\nThis book reveals the untold stories of brilliant scientists whose groundbreaking contributions have been overlooked by history.');
}

// Reading List Functionality
let readingList = [];

function showAddBookForm() {
    const title = prompt('Enter book title:');
    if (title) {
        const author = prompt('Enter author name:');
        const genre = prompt('Enter genre (optional):');
        
        const book = {
            id: Date.now(),
            title: title,
            author: author || 'Unknown Author',
            genre: genre || 'General'
        };
        
        addBookToList(book);
    }
}

function addBookToList(book) {
    readingList.push(book);
    updateReadingListDisplay();
    showNotification(`"${book.title}" added to your reading list!`);
}

function removeBookFromList(bookId) {
    const bookIndex = readingList.findIndex(book => book.id === bookId);
    if (bookIndex > -1) {
        const removedBook = readingList.splice(bookIndex, 1)[0];
        updateReadingListDisplay();
        showNotification(`"${removedBook.title}" removed from your reading list.`);
    }
}

function clearReadingList() {
    if (readingList.length > 0 && confirm('Are you sure you want to clear your entire reading list?')) {
        readingList = [];
        updateReadingListDisplay();
        showNotification('Reading list cleared!');
    }
}

function updateReadingListDisplay() {
    const readingListContainer = document.getElementById('reading-list');
    
    if (readingList.length === 0) {
        readingListContainer.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-book-open"></i>
                <h3>Your reading list is empty</h3>
                <p>Start adding books to track your reading journey</p>
            </div>
        `;
    } else {
        readingListContainer.innerHTML = readingList.map(book => `
            <div class="book-item">
                <button class="remove-btn" onclick="removeBookFromList(${book.id})" title="Remove book">×</button>
                <h4>${book.title}</h4>
                <p><strong>Author:</strong> ${book.author}</p>
                <p><strong>Genre:</strong> ${book.genre}</p>
            </div>
        `).join('');
    }
}

// Add book to reading list from featured book
function addFeaturedBookToList() {
    const book = {
        id: Date.now(),
        title: 'THE FORGOTTEN SCIENTISTS WHO CHANGED THE WORLD',
        author: 'DR. AMJAD WAFA',
        genre: 'Science/History'
    };
    
    addBookToList(book);
}

// Update the "Add to Reading List" button functionality
document.addEventListener('DOMContentLoaded', function() {
    // Find the "Add to Reading List" button and add click handler
    const addToListBtn = document.querySelector('.book-actions .btn-secondary');
    if (addToListBtn) {
        addToListBtn.onclick = addFeaturedBookToList;
    }
    
    // Initialize reading list display
    updateReadingListDisplay();
});
