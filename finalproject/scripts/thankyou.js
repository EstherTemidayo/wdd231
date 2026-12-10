import './shared.mjs';

const box = document.getElementById('application-summary');

if (box) {
    const params = new URLSearchParams(window.location.search);
    box.innerHTML = `
        <p><strong>Brand Name:</strong> ${params.get('brand') || 'N/A'}</p>
        <p><strong>Full Name:</strong> ${params.get('owner') || 'N/A'}</p>
        <p><strong>Email:</strong> ${params.get('email') || 'N/A'}</p>
        <p><strong>Phone:</strong> ${params.get('phone') || 'N/A'}</p>
        <p><strong>Category:</strong> ${params.get('department') || 'N/A'}</p>
        <p><strong>Location:</strong> ${params.get('location') || 'N/A'}</p>
        <p><strong>Details:</strong> ${params.get('notes') || 'None'}</p>
    `;
}
