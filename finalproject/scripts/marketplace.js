import { getSaved, toggleSaved } from './shared.mjs';

const grid = document.getElementById('makers-grid');
const filterBtns = document.querySelectorAll('.filters button');
const modal = document.getElementById('maker-modal');
const closeBtn = document.getElementById('close-modal');

let makersList = [];

async function fetchMakers() {
    try {
        const response = await fetch('data/makers.json');
        if (!response.ok) {
            throw new Error('Failed to load makers');
        }
        makersList = await response.json();
        displayMakers(makersList);
    } catch (error) {
        if (grid) {
            grid.innerHTML = '<p>Unable to load the marketplace right now.</p>';
        }
    }
}

function displayMakers(items) {
    if (!grid) return;
    const saved = getSaved();

    grid.innerHTML = items.map(maker => {
        const isSaved = saved.includes(maker.id);
        return `
            <article class="card">
                <img src="images/${maker.image}" alt="${maker.signaturePiece}" width="300" height="200" loading="lazy">
                <span class="dept">${maker.department}</span>
                <h3>${maker.brand}</h3>
                <p>${maker.signaturePiece}</p>
                <p class="price">${maker.priceRange}</p>
                <p>${maker.location}</p>
                <div class="card-btns">
                    <button type="button" class="btn view-btn" data-id="${maker.id}">Details</button>
                    <button type="button" class="save-btn ${isSaved ? 'saved' : ''}" data-id="${maker.id}">
                        ${isSaved ? 'Saved' : 'Save'}
                    </button>
                </div>
            </article>
        `;
    }).join('');

    grid.querySelectorAll('.view-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const found = makersList.find(m => m.id === btn.dataset.id);
            if (found && modal) {
                document.getElementById('modal-brand').textContent = found.brand;
                document.getElementById('modal-dept').textContent = found.department;
                document.getElementById('modal-piece').textContent = found.signaturePiece;
                document.getElementById('modal-price').textContent = found.priceRange;
                document.getElementById('modal-location').textContent = found.location;
                document.getElementById('modal-order').textContent = found.orderDetails;
                modal.showModal();
            }
        });
    });

    grid.querySelectorAll('.save-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const updated = toggleSaved(btn.dataset.id);
            const active = updated.includes(btn.dataset.id);
            btn.classList.toggle('saved', active);
            btn.textContent = active ? 'Saved' : 'Save';
        });
    });
}

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const choice = btn.dataset.dept;
        if (choice === 'All') {
            displayMakers(makersList);
        } else if (choice === 'Saved') {
            const saved = getSaved();
            displayMakers(makersList.filter(m => saved.includes(m.id)));
        } else {
            displayMakers(makersList.filter(m => m.department === choice));
        }
    });
});

if (closeBtn && modal) {
    closeBtn.addEventListener('click', () => modal.close());
    modal.addEventListener('click', event => {
        if (event.target === modal) {
            modal.close();
        }
    });
}

fetchMakers();
