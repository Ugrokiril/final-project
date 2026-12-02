const catalogState = {
    category: 'all',
    page: 1
};

const priceState = {
    categoryId: 'price-brows',
    page: 1
};

function getCatalogPerPage() {
    if (window.innerWidth <= 600) return 2;
    if (window.innerWidth <= 1280) return 3;
    return 4;
}

function getPriceItemsPerColumn() {
    return window.innerWidth <= 600 ? 5 : 7;
}

function renderCatalog() {
    const cards = Array.from(document.querySelectorAll('.service-card'));
    const filtered = cards.filter((card) => {
        return catalogState.category === 'all' || card.getAttribute('data-category') === catalogState.category;
    });

    const perPage = getCatalogPerPage();
    const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
    if (catalogState.page > totalPages) {
        catalogState.page = totalPages;
    }

    const start = (catalogState.page - 1) * perPage;
    const end = start + perPage;

    cards.forEach((card) => {
        card.style.display = 'none';
    });

    filtered.slice(start, end).forEach((card) => {
        card.style.display = 'flex';
    });

    renderPager({
        pagerId: 'catalogPager',
        prevId: 'catalogPrev',
        nextId: 'catalogNext',
        dotsId: 'catalogDots',
        currentPage: catalogState.page,
        totalPages,
        onSelectPage: (page) => {
            catalogState.page = page;
            renderCatalog();
        }
    });
}

function renderPriceBlock() {
    const activeBlock = document.getElementById(priceState.categoryId);
    if (!activeBlock) return;

    const lists = Array.from(activeBlock.querySelectorAll('.price-list'));
    const perList = getPriceItemsPerColumn();

    let maxPages = 1;
    lists.forEach((list) => {
        const items = Array.from(list.querySelectorAll('li'));
        const listPages = Math.max(1, Math.ceil(items.length / perList));
        if (listPages > maxPages) {
            maxPages = listPages;
        }
    });

    if (priceState.page > maxPages) {
        priceState.page = maxPages;
    }

    lists.forEach((list) => {
        const items = Array.from(list.querySelectorAll('li'));
        const listPages = Math.max(1, Math.ceil(items.length / perList));
        const effectivePage = Math.min(priceState.page, listPages);
        const start = (effectivePage - 1) * perList;
        const end = start + perList;

        items.forEach((item, idx) => {
            item.classList.toggle('price-page-hidden', idx < start || idx >= end);
        });
    });

    renderPager({
        pagerId: 'pricePager',
        prevId: 'pricePrev',
        nextId: 'priceNext',
        dotsId: 'priceDots',
        currentPage: priceState.page,
        totalPages: maxPages,
        onSelectPage: (page) => {
            priceState.page = page;
            renderPriceBlock();
        }
    });
}

function renderPager({ pagerId, prevId, nextId, dotsId, currentPage, totalPages, onSelectPage }) {
    const pager = document.getElementById(pagerId);
    const prevBtn = document.getElementById(prevId);
    const nextBtn = document.getElementById(nextId);
    const dotsContainer = document.getElementById(dotsId);

    if (!pager || !prevBtn || !nextBtn || !dotsContainer) return;

    if (totalPages <= 1) {
        pager.classList.add('is-hidden');
        return;
    }

    pager.classList.remove('is-hidden');
    prevBtn.disabled = currentPage <= 1;
    nextBtn.disabled = currentPage >= totalPages;

    dotsContainer.innerHTML = '';
    for (let i = 1; i <= totalPages; i += 1) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = `pager-dot${i === currentPage ? ' active' : ''}`;
        dot.setAttribute('aria-label', `Сторінка ${i}`);
        dot.addEventListener('click', () => onSelectPage(i));
        dotsContainer.appendChild(dot);
    }
}

document.addEventListener('click', (event) => {
    const tabBtn = event.target.closest('.tab-btn');
    if (tabBtn) {
        document.querySelectorAll('.tab-btn').forEach((btn) => btn.classList.remove('active'));
        tabBtn.classList.add('active');
        catalogState.category = tabBtn.getAttribute('data-category') || 'all';
        catalogState.page = 1;
        renderCatalog();
        return;
    }

    const priceTab = event.target.closest('.price-tab');
    if (priceTab) {
        document.querySelectorAll('.price-tab').forEach((tab) => tab.classList.remove('active'));
        priceTab.classList.add('active');

        const targetId = priceTab.getAttribute('data-price-cat');
        document.querySelectorAll('.price-category-block').forEach((block) => {
            block.classList.toggle('active', block.id === targetId);
        });

        priceState.categoryId = targetId || 'price-brows';
        priceState.page = 1;
        renderPriceBlock();
        return;
    }

    if (event.target.id === 'catalogPrev') {
        if (catalogState.page > 1) {
            catalogState.page -= 1;
            renderCatalog();
        }
        return;
    }

    if (event.target.id === 'catalogNext') {
        catalogState.page += 1;
        renderCatalog();
        return;
    }

    if (event.target.id === 'pricePrev') {
        if (priceState.page > 1) {
            priceState.page -= 1;
            renderPriceBlock();
        }
        return;
    }

    if (event.target.id === 'priceNext') {
        priceState.page += 1;
        renderPriceBlock();
        return;
    }

    const actionBtn = event.target.closest('.btn');
    if (actionBtn) {
        if (actionBtn.getAttribute('type') === 'submit') {
            return;
        }

        const href = actionBtn.getAttribute('href');
        if (href && href.startsWith('#')) {
            const targetEl = document.getElementById(href.slice(1));
            if (targetEl) {
                event.preventDefault();
                targetEl.scrollIntoView({ behavior: 'smooth' });
            }
            return;
        }

        if (actionBtn.closest('.service-card') || actionBtn.closest('.card-body')) {
            event.preventDefault();
            const card = actionBtn.closest('.service-card');
            const serviceName = card ? card.querySelector('h3').textContent.trim() : 'Загальний запис';
            scrollToBooking(serviceName);
        }
        return;
    }

    const priceItem = event.target.closest('.price-list li');
    if (priceItem) {
        const spans = priceItem.querySelectorAll('span');
        const serviceName = spans[0] ? spans[0].textContent.trim() : 'Загальний запис';
        const priceText = spans[1] ? spans[1].textContent.trim() : '';
        const label = priceText ? `${serviceName} (${priceText})` : serviceName;
        scrollToBooking(label);
    }
});

document.addEventListener('submit', (event) => {
    if (event.target.id === 'bookingForm') {
        event.preventDefault();
        const nameInput = document.getElementById('clientName');
        const phoneInput = document.getElementById('clientPhone');
        const selectedService = document.getElementById('selectedService');

        alert(`Дякуємо, ${nameInput.value}! Вашу заявку прийнято. Ми зателефонуємо на ${phoneInput.value}.`);
        event.target.reset();
        if (selectedService) {
            selectedService.textContent = 'Послуга: Загальний запис';
        }
    }
});

function scrollToBooking(serviceName) {
    const selectedService = document.getElementById('selectedService');
    const bookingSection = document.getElementById('booking');
    const nameInput = document.getElementById('clientName');

    if (selectedService) {
        selectedService.textContent = `Послуга: ${serviceName}`;
    }
    if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: 'smooth' });
    }
    if (nameInput) {
        nameInput.focus();
    }
}

window.addEventListener('resize', () => {
    renderCatalog();
    renderPriceBlock();
});

document.addEventListener('DOMContentLoaded', () => {
    renderCatalog();
    renderPriceBlock();
});