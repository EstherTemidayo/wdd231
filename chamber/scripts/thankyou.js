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

// Read submitted form values from the URL
const params = new URLSearchParams(window.location.search);
const summaryBox = document.getElementById('application-summary');

const tierNames = {
    np: 'NP Membership (Non-Profit - Free)',
    bronze: 'Bronze Membership (₦50,000 / year)',
    silver: 'Silver Membership (₦120,000 / year)',
    gold: 'Gold Membership (₦250,000 / year)'
};

if (summaryBox) {
    const firstName = params.get('firstName') || 'Not provided';
    const lastName = params.get('lastName') || 'Not provided';
    const email = params.get('email') || 'Not provided';
    const phone = params.get('phone') || 'Not provided';
    const organization = params.get('organization') || 'Not provided';
    const levelKey = params.get('membershipLevel') || '';
    const membership = tierNames[levelKey] || 'Not selected';
    const submittedTime = params.get('timestamp') || 'Not recorded';

    const items = [
        { label: 'Name', value: `${firstName} ${lastName}` },
        { label: 'Email', value: email },
        { label: 'Mobile Phone', value: phone },
        { label: 'Business Name', value: organization },
        { label: 'Membership Level', value: membership },
        { label: 'Date Submitted', value: submittedTime }
    ];

    items.forEach((item) => {
        const row = document.createElement('p');
        const label = document.createElement('strong');
        label.textContent = item.label;
        const val = document.createElement('span');
        val.textContent = item.value;
        row.appendChild(label);
        row.appendChild(val);
        summaryBox.appendChild(row);
    });
}

// Footer dates
document.getElementById('currentyear').textContent = new Date().getFullYear();
document.getElementById('lastModified').textContent = `Last Modified: ${document.lastModified}`;
