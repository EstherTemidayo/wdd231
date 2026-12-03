import { places } from '../data/discover.mjs';

const menuBtn = document.getElementById('menu-btn');
const primaryNav = document.getElementById('primary-nav');

const menuIcon = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
const closeIcon = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';

if (menuBtn && primaryNav) {
    menuBtn.addEventListener('click', () => {
        const isOpen = primaryNav.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', isOpen);
        menuBtn.innerHTML = isOpen ? closeIcon : menuIcon;
    });
}

// Visitor welcome message using localStorage
const visitBanner = document.getElementById('visit-banner');
if (visitBanner) {
    const msPerDay = 86400000;
    const now = Date.now();
    const lastVisit = Number(localStorage.getItem('ekoLastVisit'));

    if (!lastVisit) {
        visitBanner.textContent = 'Welcome! Let us know if you have any questions.';
    } else {
        const daysBetween = Math.floor((now - lastVisit) / msPerDay);
        if (daysBetween < 1) {
            visitBanner.textContent = 'Back so soon! Awesome!';
        } else if (daysBetween === 1) {
            visitBanner.textContent = 'You last visited 1 day ago.';
        } else {
            visitBanner.textContent = `You last visited ${daysBetween} days ago.`;
        }
    }

    localStorage.setItem('ekoLastVisit', String(now));
}

// Build the 8 Lagos Discover cards
const discoverGrid = document.getElementById('discover-grid');
const placeModal = document.getElementById('place-modal');
const modalTitle = document.getElementById('modal-place-title');
const modalAddress = document.getElementById('modal-place-address');
const modalDetails = document.getElementById('modal-place-details');

if (discoverGrid) {
    places.forEach((place, index) => {
        const card = document.createElement('article');
        card.className = `discover-card area-${index + 1}`;

        card.innerHTML = `
            <h2>${place.name}</h2>
            <figure>
                <img src="images/${place.image}" alt="${place.name}" loading="lazy" width="300" height="200">
            </figure>
            <address>${place.address}</address>
            <p>${place.description}</p>
            <button type="button" class="cta-outline learn-more-btn">Learn More</button>
        `;

        const btn = card.querySelector('.learn-more-btn');
        btn.addEventListener('click', () => {
            if (placeModal) {
                modalTitle.textContent = place.name;
                modalAddress.textContent = place.address;
                modalDetails.textContent = place.details;
                placeModal.showModal();
            }
        });

        discoverGrid.appendChild(card);
    });
}

// Close modal button & backdrop click
const closeBtn = document.querySelector('#place-modal .close-modal');
if (closeBtn && placeModal) {
    closeBtn.addEventListener('click', () => placeModal.close());
    placeModal.addEventListener('click', (e) => {
        if (e.target === placeModal) {
            placeModal.close();
        }
    });
}

// Footer dates
document.getElementById('currentyear').textContent = new Date().getFullYear();
document.getElementById('lastModified').textContent = `Last Modified: ${document.lastModified}`;
