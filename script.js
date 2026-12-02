document.addEventListener('click', (event) => {
    const tabBtn = event.target.closest('.tab-btn');
    if (tabBtn) {
        document.querySelectorAll('.tab-btn').forEach((btn) => btn.classList.remove('active'));
        tabBtn.classList.add('active');

        const category = tabBtn.getAttribute('data-category');
        document.querySelectorAll('.service-card').forEach((card) => {
            if (category === 'all' || card.getAttribute('data-category') === category) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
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
        return;
    }

    const actionBtn = event.target.closest('.btn');
    if (actionBtn) {
        if (actionBtn.getAttribute('type') === 'submit') {
            return;
        }

        const href = actionBtn.getAttribute('href');
        if (href === '#contacts') {
            event.preventDefault();
            const contacts = document.getElementById('contacts');
            if (contacts) {
                contacts.scrollIntoView({ behavior: 'smooth' });
            }
            return;
        }

        event.preventDefault();
        const card = actionBtn.closest('.service-card');
        const serviceName = card ? card.querySelector('h3').textContent : 'Загальний запис';
        scrollToBooking(serviceName);
        return;
    }

    const priceItem = event.target.closest('.price-list li');
    if (priceItem) {
        const firstSpan = priceItem.querySelector('span');
        const serviceName = firstSpan ? firstSpan.textContent : 'Загальний запис';
        scrollToBooking(serviceName);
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
