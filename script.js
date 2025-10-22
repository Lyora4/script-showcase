// Roblox Script Showcase with YouTube
class ScriptShowcase {
    constructor() {
        this.scripts = [];
        this.filteredScripts = [];
        this.currentCategory = 'all';
        this.currentSort = 'newest';
        this.searchTerm = '';
        this.init();
    }

    async init() {
        await this.loadScripts();
        this.setupEventListeners();
        this.renderScripts();
        this.updateStats();
    }

    // Sample data dengan YouTube video IDs yang REAL
    async loadScripts() {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        this.scripts = [
            {
                id: 1,
                title: "Part Controller",
                description: "If you want the unanchored part to stick to your body, please just use a toggle ring.",
                category: "fe",
                youtubeId: "ZrX1drrJ2eA",
                author: "Lyora",
                date: "15-10-2025",
                views: 1500,
                duration: "2:01"
            },
            {
                id: 2,
                title: "Teleport Premium ( IDK )",
                description: "This premium teleport lets you quickly move around while automatically detecting mods and admins nearby for added safety and control.",
                category: "fe",
                youtubeId: "g6anXeKrg70",
                author: "Lyora",
                date: "17-10-20025",
                views: 700,
                duration: "1:03"
            },
            {
                id: 3,
                title: "Arsenal AUTO TP + AIMBOT",
                description: "This script offers auto teleport and aimbot for Arsenal, controlled by manual keys for better precision. I can’t share preview images because my account got banned from the server for using it too aggressively.",
                category: "fe",
                youtubeId: "Y-JpyHarAHc",
                author: "FreeScript",
                date: "10-10-2025",
                views: 21000,
                duration: "00:57"
            },
            {
                id: 4,
                title: "SC Spade Troll Universal ( Y All Get Key Manually 😁 )",
                description: "Universal troll script for SC Spade with fun features. This script mainly lets you bring parts to other players when a player gets hit by an unanchored part, they’ll get knocked far away. It won’t work if the player is sitting.",
                category: "fe",
                youtubeId: "2gF87jvGIJE",
                author: "Spade",
                date: "9-10-2025",
                views: 15000,
                duration: "00:59"
            },
            {
                id: 5,
                title: "Team Latam SS",
                description: "If this script doesn't work on your server-side executor, it means your executor has blacklisted this script.",
                category: "ss",
                youtubeId: "iW4FSh7q8PA",
                author: "Lyora",
                date: "22-10-2025",
                views: 1000,
                duration: "6:01"
            },
            {
                id: 6,
                title: "Server Fun ( SF )",
                description: "If this script doesn't work on your server-side executor, it means your executor has blacklisted this script",
                category: "ss",
                youtubeId: "9Ylfj3mpC5Q",
                author: "SFTeam",
                date: "3-04-2025",
                views: 7500,
                duration: "no preview cuz my executor blaclist this sc"
            }
        ];

        this.filteredScripts = [...this.scripts];
    }

    setupEventListeners() {
        // Category filter
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const category = e.target.dataset.category;
                this.setCategory(category);
            });
        });

        // Search
        document.getElementById('searchInput').addEventListener('input', (e) => {
            this.searchTerm = e.target.value.toLowerCase();
            this.filterScripts();
        });

        // Sort
        document.getElementById('sortSelect').addEventListener('change', (e) => {
            this.currentSort = e.target.value;
            this.sortScripts();
            this.renderScripts();
        });

        // Modal close
        document.getElementById('modalClose').addEventListener('click', () => {
            this.closeModal();
        });

        // Close modal on outside click
        document.getElementById('videoModal').addEventListener('click', (e) => {
            if (e.target.id === 'videoModal') {
                this.closeModal();
            }
        });

        // Close modal with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModal();
            }
        });
    }

    setCategory(category) {
        this.currentCategory = category;
        
        // Update active nav link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.dataset.category === category) {
                link.classList.add('active');
            }
        });

        this.filterScripts();
    }

    filterScripts() {
        this.filteredScripts = this.scripts.filter(script => {
            const matchesCategory = this.currentCategory === 'all' || script.category === this.currentCategory;
            const matchesSearch = script.title.toLowerCase().includes(this.searchTerm) || 
                                script.description.toLowerCase().includes(this.searchTerm) ||
                                script.author.toLowerCase().includes(this.searchTerm);
            
            return matchesCategory && matchesSearch;
        });

        this.sortScripts();
        this.renderScripts();
        this.updateStats();
    }

    sortScripts() {
        switch (this.currentSort) {
            case 'newest':
                this.filteredScripts.sort((a, b) => new Date(b.date) - new Date(a.date));
                break;
            case 'oldest':
                this.filteredScripts.sort((a, b) => new Date(a.date) - new Date(b.date));
                break;
            case 'popular':
                this.filteredScripts.sort((a, b) => b.views - a.views);
                break;
        }
    }

    renderScripts() {
        const grid = document.getElementById('scriptsGrid');
        const loading = document.getElementById('loading');
        const emptyState = document.getElementById('emptyState');

        // Show loading initially
        if (this.scripts.length === 0) {
            loading.style.display = 'block';
            grid.innerHTML = '';
            emptyState.style.display = 'none';
            return;
        }

        loading.style.display = 'none';

        if (this.filteredScripts.length === 0) {
            grid.innerHTML = '';
            emptyState.style.display = 'block';
            return;
        }

        emptyState.style.display = 'none';
        
        grid.innerHTML = this.filteredScripts.map(script => `
            <div class="script-card" data-id="${script.id}" onclick="showcase.openModal(${script.id})">
                <div class="script-video">
                    <div class="youtube-thumbnail" style="background-image: url('https://img.youtube.com/vi/${script.youtubeId}/maxresdefault.jpg')">
                        <div class="youtube-logo">
                            <i class="fab fa-youtube"></i> YouTube
                        </div>
                        <div class="play-overlay">
                            <div class="play-icon">
                                <i class="fas fa-play"></i>
                            </div>
                        </div>
                        <div class="video-duration">
                            ${script.duration}
                        </div>
                    </div>
                </div>
                <div class="script-info">
                    <div class="script-header">
                        <h3 class="script-title">${script.title}</h3>
                        <span class="category-badge ${script.category === 'fe' ? 'badge-fe' : 'badge-ss'}">
                            ${script.category.toUpperCase()}
                        </span>
                    </div>
                    <p class="script-description">${script.description}</p>
                    <div class="script-meta">
                        <div class="posted-by">
                            <i class="fas fa-user"></i>
                            <span>${script.author}</span>
                        </div>
                        <div class="script-views">
                            <i class="fas fa-eye"></i>
                            <span>${this.formatNumber(script.views)} views</span>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');

        // Add click effects to cards
        this.addCardClickEffects();
    }

    addCardClickEffects() {
        const cards = document.querySelectorAll('.script-card');
        cards.forEach(card => {
            // Remove any existing click listeners to avoid duplicates
            card.removeEventListener('click', this.handleCardClick);
            
            // Add new click listener
            card.addEventListener('click', this.handleCardClick);
            
            // Add keyboard accessibility
            card.setAttribute('tabindex', '0');
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    const scriptId = card.dataset.id;
                    this.openModal(parseInt(scriptId));
                }
            });
        });
    }

    handleCardClick(e) {
        // Prevent event bubbling if clicking on interactive elements
        if (e.target.tagName === 'BUTTON' || 
            e.target.tagName === 'A' || 
            e.target.closest('button') || 
            e.target.closest('a')) {
            return;
        }
        
        const card = e.currentTarget;
        const scriptId = card.dataset.id;
        
        // Add click feedback
        card.style.transform = 'scale(0.98)';
        setTimeout(() => {
            card.style.transform = '';
        }, 150);
        
        showcase.openModal(parseInt(scriptId));
    }

    openModal(scriptId) {
        const script = this.scripts.find(s => s.id === scriptId);
        if (!script) return;

        const modal = document.getElementById('videoModal');
        const youtubePlayer = document.getElementById('youtubePlayer');
        const title = document.getElementById('modalTitle');
        const category = document.getElementById('modalCategory');
        const author = document.getElementById('modalAuthor');
        const description = document.getElementById('modalDescription');
        const views = document.getElementById('modalViews');
        const youtubeLink = document.getElementById('youtubeLink');

        // Set modal content
        title.textContent = script.title;
        category.textContent = script.category.toUpperCase();
        category.className = `category-badge ${script.category === 'fe' ? 'badge-fe' : 'badge-ss'}`;
        author.textContent = script.author;
        description.textContent = script.description;
        views.textContent = this.formatNumber(script.views);
        youtubeLink.href = `https://www.youtube.com/watch?v=${script.youtubeId}`;

        // Load YouTube video dengan autoplay
        const youtubeSrc = `https://www.youtube.com/embed/${script.youtubeId}?autoplay=1&rel=0&modestbranding=1`;
        youtubePlayer.src = youtubeSrc;

        // Show modal
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';

        // Focus trap for accessibility
        this.setupModalFocusTrap();
    }

    setupModalFocusTrap() {
        const modal = document.getElementById('videoModal');
        const focusableElements = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (firstElement) {
            firstElement.focus();
        }

        // Trap focus inside modal
        modal.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                if (e.shiftKey) {
                    if (document.activeElement === firstElement) {
                        e.preventDefault();
                        lastElement.focus();
                    }
                } else {
                    if (document.activeElement === lastElement) {
                        e.preventDefault();
                        firstElement.focus();
                    }
                }
            }
        });
    }

    closeModal() {
        const modal = document.getElementById('videoModal');
        const youtubePlayer = document.getElementById('youtubePlayer');
        
        // Stop YouTube video
        youtubePlayer.src = '';
        
        modal.classList.remove('show');
        document.body.style.overflow = '';
        
        // Return focus to the card that was clicked
        const activeCard = document.querySelector('.script-card[data-id]:focus');
        if (activeCard) {
            activeCard.focus();
        }
    }

    // Utility functions
    downloadScript() {
        const scriptTitle = document.getElementById('modalTitle').textContent;
        const scriptAuthor = document.getElementById('modalAuthor').textContent;
        
        // Simulate download
        this.showNotification(`Mendownload "${scriptTitle}"...`, 'success');
        
        // In real implementation, this would download the actual script file
        setTimeout(() => {
            this.showNotification(`"${scriptTitle}" berhasil didownload!`, 'success');
        }, 2000);
    }

    copyScriptCode() {
        const scriptTitle = document.getElementById('modalTitle').textContent;
        const scriptAuthor = document.getElementById('modalAuthor').textContent;
        
        // Simulate copy to clipboard
        const scriptCode = `-- ${scriptTitle}
-- Script by ${scriptAuthor}
-- Generated on ${new Date().toLocaleDateString('id-ID')}

Here For FE : https://kyluesky.vercel.app/
Here For SS : https://discord.gg/6A4DrzYSak

-- Your amazing script goes here...`;

        navigator.clipboard.writeText(scriptCode)
            .then(() => {
                this.showNotification('Script code berhasil disalin ke clipboard! paste di notepad', 'success');
            })
            .catch(() => {
                // Fallback for older browsers
                const textArea = document.createElement('textarea');
                textArea.value = scriptCode;
                textArea.style.position = 'fixed';
                textArea.style.opacity = '0';
                document.body.appendChild(textArea);
                textArea.select();
                document.execCommand('copy');
                document.body.removeChild(textArea);
                this.showNotification('Script code berhasil disalin!', 'success');
            });
    }

    showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notification => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        });

        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${type === 'success' ? 'check' : type === 'error' ? 'exclamation-triangle' : 'info'}"></i>
                <span>${message}</span>
            </div>
        `;

        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? 'var(--success)' : type === 'error' ? 'var(--danger)' : 'var(--primary)'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: var(--border-radius);
            box-shadow: var(--shadow-lg);
            z-index: 3000;
            animation: slideInRight 0.3s ease;
            max-width: 300px;
            cursor: pointer;
        `;

        // Close notification on click
        notification.addEventListener('click', () => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        });

        document.body.appendChild(notification);

        // Remove after 4 seconds
        setTimeout(() => {
            if (document.body.contains(notification)) {
                notification.style.animation = 'slideOutRight 0.3s ease';
                setTimeout(() => {
                    if (document.body.contains(notification)) {
                        document.body.removeChild(notification);
                    }
                }, 300);
            }
        }, 4000);
    }

    updateStats() {
        const totalScripts = document.getElementById('totalScripts');
        const feScripts = document.getElementById('feScripts');
        const ssScripts = document.getElementById('ssScripts');

        const feCount = this.scripts.filter(s => s.category === 'fe').length;
        const ssCount = this.scripts.filter(s => s.category === 'ss').length;

        // Animate counting
        this.animateCount(totalScripts, this.scripts.length);
        this.animateCount(feScripts, feCount);
        this.animateCount(ssScripts, ssCount);
    }

    animateCount(element, target) {
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current);
        }, 20);
    }

    formatNumber(num) {
        if (num >= 1000000) {
            return (num / 1000000).toFixed(1) + 'M';
        } else if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'K';
        }
        return num.toString();
    }
}

// Initialize the showcase
const showcase = new ScriptShowcase();

// Add notification animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .notification-content i {
        font-size: 1.2rem;
    }
    
    /* Improve card cursor and interaction */
    .script-card {
        cursor: pointer;
        transition: all 0.2s ease;
    }
    
    .script-card:hover {
        transform: translateY(-2px);
    }
    
    .script-card:active {
        transform: scale(0.98);
    }
    
    .script-card:focus {
        outline: 2px solid var(--primary);
        outline-offset: 2px;
    }
`;
document.head.appendChild(style);

// Add footer category links
document.querySelectorAll('.footer-section a[data-category]').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const category = e.target.dataset.category;
        showcase.setCategory(category);
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});

// Handle YouTube thumbnail errors
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('youtube-thumbnail')) {
        const thumbnails = document.querySelectorAll('.youtube-thumbnail');
        thumbnails.forEach(thumb => {
            thumb.style.backgroundImage = thumb.style.backgroundImage.replace('maxresdefault.jpg', 'hqdefault.jpg');
        });
    }
});