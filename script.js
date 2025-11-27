document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Loading Animation & Site Content Fade-In ---
    
    const loadingScreen = document.getElementById('loading-screen');

    window.addEventListener('load', () => {
        setTimeout(() => {
            loadingScreen.style.opacity = '0';
            setTimeout(() => {
                loadingScreen.style.visibility = 'hidden';
            }, 1000); 
        }, 500); 
    });


    
    const galleryContainer = document.querySelector(".masonry-grid");

    if (galleryContainer) {
        
        const modal = document.getElementById("gallery-modal");
        const modalImg = document.getElementById("modal-image");
        const closeBtn = document.querySelector(".close-btn");
        const galleryItems = document.querySelectorAll(".gallery-item");
        
        const closeModal = () => {
            modal.style.display = "none";
        };

        galleryItems.forEach(item => {
            item.addEventListener('click', function() {
                modal.style.display = "block";
                const largeSrc = this.getAttribute('data-large') || this.src;
                modalImg.src = largeSrc;
            });
        });

    
        closeBtn.addEventListener('click', closeModal);

        window.addEventListener('click', (event) => {
            if (event.target === modal) {
                closeModal();
            }
        });
        
        document.addEventListener('keydown', (event) => {
            if (event.key === "Escape" && modal.style.display === "block") {
                closeModal();
            }
        });
    }
});

// Global variables to track the state of the currently viewed image
let currentImageLikes = 0;
let isImageLiked = false;

// --- Heart React Function ---
function toggleLike(heartElement) {
    if (isImageLiked) {
        // UNLIKE operation
        isImageLiked = false;
        currentImageLikes--;
        
        // Change icon to outline heart (&#9825;)
        heartElement.innerHTML = '&#9825;';
        heartElement.classList.remove('liked');
        heartElement.classList.add('empty');
        
    } else {
        // LIKE operation
        isImageLiked = true;
        currentImageLikes++;
        
        // Change icon to solid heart (&#9829;)
        heartElement.innerHTML = '&#9829;';
        heartElement.classList.remove('empty');
        heartElement.classList.add('liked');
    }
    
    // Update the displayed count
    document.getElementById('likeCount').textContent = `${currentImageLikes} Likes`;
}


// --- Modal Functions (Modify/Ensure these exist) ---

const modal = document.getElementById('gallery-modal');
const modalImage = document.getElementById('modal-image');
const closeBtn = document.querySelector('.close-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

// Function to open the modal
function openModal(largeImageSrc) {
    modal.style.display = "block";
    modalImage.src = largeImageSrc;
    
    // --- IMPORTANT: Reset the Heart State for the new image ---
    currentImageLikes = 0; // Reset count
    isImageLiked = false; // Reset like state
    
    const heartIcon = document.getElementById('heartIcon');
    const likeCount = document.getElementById('likeCount');
    
    if (heartIcon) {
        heartIcon.innerHTML = '&#9825;'; // Outline heart
        heartIcon.classList.remove('liked');
        heartIcon.classList.add('empty');
    }
    
    if (likeCount) {
        likeCount.textContent = `${currentImageLikes} Likes`;
    }
    // --------------------------------------------------------
}

// Function to close the modal
function closeModal() {
    modal.style.display = "none";
}

// Event listeners to make gallery items open the modal
galleryItems.forEach(item => {
    // Note: I changed your HTML thumbnail image attributes to data-large="large-photo-name.jpg" 
    // to correctly pass the large image source.
    item.addEventListener('click', () => {
        const largeSrc = item.getAttribute('data-large'); 
        openModal(largeSrc);
    });
});

// Event listener for the close button
closeBtn.addEventListener('click', closeModal);

// Optional: Close modal if user clicks outside of it
window.onclick = function(event) {
    if (event.target == modal) {
        closeModal();
    }
}

