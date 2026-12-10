export function initShared() {
    const menuBtn = document.getElementById('menu-btn');
    const nav = document.getElementById('primary-nav');

    if (menuBtn && nav) {
        menuBtn.addEventListener('click', () => {
            const open = nav.classList.toggle('open');
            menuBtn.setAttribute('aria-expanded', open);
        });
    }

    const yearSpan = document.getElementById('currentyear');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    const modifiedP = document.getElementById('lastModified');
    if (modifiedP) {
        modifiedP.textContent = `Last Modified: ${document.lastModified}`;
    }

    updateCount();
    loadHome();
}

export function getSaved() {
    return JSON.parse(localStorage.getItem('afrodripSaved')) || [];
}

export function toggleSaved(id) {
    let list = getSaved();
    if (list.includes(id)) {
        list = list.filter(item => item !== id);
    } else {
        list.push(id);
    }
    localStorage.setItem('afrodripSaved', JSON.stringify(list));
    updateCount();
    return list;
}

export function updateCount() {
    const countSpan = document.getElementById('saved-count');
    if (countSpan) {
        countSpan.textContent = getSaved().length;
    }
}

async function loadHome() {
    const statusP = document.getElementById('visitor-status');
    if (statusP) {
        const visited = localStorage.getItem('afrodripVisited');
        const count = getSaved().length;
        if (!visited) {
            statusP.textContent = 'Welcome to AfroDrip. Browse local Nigerian fashion makers below.';
        } else {
            statusP.textContent = `Welcome back. You have ${count} saved maker(s) in your list.`;
        }
        localStorage.setItem('afrodripVisited', 'true');
    }

    const featuredBox = document.getElementById('featured-makers');
    if (featuredBox) {
        try {
            const response = await fetch('data/makers.json');
            if (!response.ok) {
                throw new Error('Could not fetch makers');
            }
            const data = await response.json();
            const topFour = data.slice(0, 4);

            featuredBox.innerHTML = topFour.map(maker => `
                <article class="card">
                    <img src="images/${maker.image}" alt="${maker.signaturePiece}" width="300" height="240" loading="lazy">
                    <span class="dept">${maker.department}</span>
                    <h3>${maker.brand}</h3>
                    <p>${maker.signaturePiece}</p>
                    <p class="price">${maker.priceRange}</p>
                    <p>${maker.location}</p>
                </article>
            `).join('');
        } catch (error) {
            featuredBox.innerHTML = '<p>Could not load makers right now.</p>';
        }
    }
}

initShared();
