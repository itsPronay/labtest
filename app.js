const API_URL = 'https://jsonplaceholder.typicode.com/comments';
const commentsContainer = document.getElementById('commentsContainer');
const loadBtn = document.getElementById('loadBtn');
const clearBtn = document.getElementById('clearBtn');
const loadingSpinner = document.getElementById('loadingSpinner');

let allComments = [];

// Load comments from API
loadBtn.addEventListener('click', async () => {
    try {
        loadingSpinner.style.display = 'block';
        commentsContainer.innerHTML = '';

        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        allComments = await response.json();
        displayComments(allComments);
        loadingSpinner.style.display = 'none';
    } catch (error) {
        console.error('Error fetching comments:', error);
        loadingSpinner.style.display = 'none';
        commentsContainer.innerHTML = `<div class="empty-state"><h3>Error loading comments</h3><p>${error.message}</p></div>`;
    }
});

// Display comments in grid
function displayComments(comments) {
    if (comments.length === 0) {
        commentsContainer.innerHTML = `<div class="empty-state"><h3>No comments to display</h3><p>Click "Load Comments" to fetch data from the API</p></div>`;
        return;
    }

    commentsContainer.innerHTML = '';
    comments.forEach((comment) => {
        const card = createCommentCard(comment);
        commentsContainer.appendChild(card);
    });
}

// Create a comment card element
function createCommentCard(comment) {
    const card = document.createElement('div');
    card.className = 'comment-card';
    card.setAttribute('data-id', comment.id);

    const emailDisplay = maskEmail(comment.email, false); // Initial state - not masked
    
    card.innerHTML = `
        <div class="comment-header">
            <div class="comment-name">${escapeHtml(comment.name)}</div>
            <div class="comment-email" data-original="${comment.email}" data-masked="false">${escapeHtml(emailDisplay)}</div>
        </div>
        <div class="comment-body">${escapeHtml(comment.body)}</div>
        <div class="comment-actions">
            <button class="btn btn-mask" onclick="toggleMaskEmail(this)">Mask Email</button>
            <button class="btn btn-danger" onclick="deleteComment(this)">Delete</button>
        </div>
    `;

    return card;
}

// Toggle mask email on card
async function toggleMaskEmail(button) {
    const card = button.closest('.comment-card');
    const emailElement = card.querySelector('.comment-email');
    const commentId = card.getAttribute('data-id');
    const isMasked = emailElement.getAttribute('data-masked') === 'true';
    const originalEmail = emailElement.getAttribute('data-original');

    try {
        // Send PATCH request to API (endpoint doesn't actually modify, but we make the request as per requirements)
        const response = await fetch(`${API_URL}/${commentId}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email: isMasked ? originalEmail : maskEmail(originalEmail, true),
            }),
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        // Toggle the masked state
        const newMaskedState = !isMasked;
        emailElement.setAttribute('data-masked', newMaskedState);
        emailElement.textContent = escapeHtml(maskEmail(originalEmail, newMaskedState));
        emailElement.classList.toggle('masked', newMaskedState);

        // Update button text
        button.textContent = newMaskedState ? 'Unmask Email' : 'Mask Email';
    } catch (error) {
        console.error('Error updating email:', error);
        alert('Failed to update email mask. Please try again.');
    }
}

// Delete comment card
async function deleteComment(button) {
    const card = button.closest('.comment-card');
    const commentId = card.getAttribute('data-id');

    try {
        const response = await fetch(`${API_URL}/${commentId}`, {
            method: 'DELETE',
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        // Remove card from DOM without page refresh
        card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        card.style.opacity = '0';
        card.style.transform = 'scale(0.95)';
        
        setTimeout(() => {
            card.remove();
            
            // Show empty state if no comments left
            const remainingCards = commentsContainer.querySelectorAll('.comment-card');
            if (remainingCards.length === 0) {
                commentsContainer.innerHTML = `<div class="empty-state"><h3>No comments remaining</h3><p>Click "Load Comments" to fetch new data</p></div>`;
            }
        }, 300);
    } catch (error) {
        console.error('Error deleting comment:', error);
        alert('Failed to delete comment. Please try again.');
    }
}

// Clear all comments
clearBtn.addEventListener('click', () => {
    commentsContainer.innerHTML = `<div class="empty-state"><h3>All comments cleared</h3><p>Click "Load Comments" to fetch data again</p></div>`;
    allComments = [];
});

// Mask email utility function
function maskEmail(email, shouldMask) {
    if (!shouldMask) {
        return email;
    }
    
    const [localPart, domain] = email.split('@');
    if (!domain) {
        return email;
    }
    
    // Mask the domain part with asterisks
    const maskedDomain = '*'.repeat(domain.length);
    return `${localPart}@${maskedDomain}`;
}

// Escape HTML to prevent XSS attacks
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;',
    };
    return text.replace(/[&<>"']/g, (char) => map[char]);
}

// Load comments on page load (optional - removes need for button click)
// Uncomment the line below to auto-load comments when page loads
// window.addEventListener('load', () => loadBtn.click());
