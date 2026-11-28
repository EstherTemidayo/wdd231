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

// Set timestamp when the join form loads
const timestampField = document.getElementById('timestamp');
if (timestampField) {
    timestampField.value = new Date().toLocaleString();
}

// Open and close membership benefit modals
const benefitButtons = document.querySelectorAll('.tier-link');
benefitButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        const dialog = document.getElementById(btn.dataset.modal);
        if (dialog) {
            dialog.showModal();
        }
    });
});

const closeButtons = document.querySelectorAll('.close-modal');
closeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        const dialog = btn.closest('dialog');
        if (dialog) {
            dialog.close();
        }
    });
});

const modals = document.querySelectorAll('.tier-modal');
modals.forEach((dialog) => {
    dialog.addEventListener('click', (e) => {
        if (e.target === dialog) {
            dialog.close();
        }
    });
});

// Display submitted form values on thankyou.html
const receiptBox = document.getElementById('submission-details');
if (receiptBox) {
    const params = new URLSearchParams(window.location.search);
    const levels = {
        np: 'NP Membership (Non-Profit - Free)',
        bronze: 'Bronze Membership (₦50,000 / year)',
        silver: 'Silver Membership (₦120,000 / year)',
        gold: 'Gold Membership (₦250,000 / year)'
    };

    const chosenLevel = params.get('membershipLevel');

    receiptBox.innerHTML = `
        <p><strong>Name:</strong> ${params.get('firstName') || ''} ${params.get('lastName') || ''}</p>
        <p><strong>Email:</strong> ${params.get('email') || ''}</p>
        <p><strong>Mobile Phone:</strong> ${params.get('phone') || ''}</p>
        <p><strong>Business Name:</strong> ${params.get('organization') || ''}</p>
        <p><strong>Membership Level:</strong> ${levels[chosenLevel] || chosenLevel || ''}</p>
        <p><strong>Application Date:</strong> ${params.get('timestamp') || ''}</p>
    `;
}

// Footer dates
document.getElementById('currentyear').textContent = new Date().getFullYear();
document.getElementById('lastModified').textContent = `Last Modified: ${document.lastModified}`;
