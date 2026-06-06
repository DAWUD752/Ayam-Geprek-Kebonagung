// Utility to format currency
const formatRupiah = (number) => {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(number);
};

// Generate WhatsApp Link for Menu Item
const getWhatsAppLink = (menuName) => {
    const phone = "6281234567890"; // Ganti dengan nomor WA asli
    const text = `Halo Ayam Geprek Kebonagung! Saya ingin memesan:\nNama: \nPesanan: ${menuName}\nAlamat: `;
    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
};

// Render Featured Menu
const renderFeaturedMenu = () => {
    const container = document.getElementById('featured-menu-container');
    if (!container) return;

    const featuredItems = menuData.filter(item => item.featured).slice(0, 4);
    
    container.innerHTML = featuredItems.map(item => `
        <div class="bg-white rounded-2xl shadow-soft overflow-hidden group hover:-translate-y-2 hover:shadow-hover transition-all duration-300">
            <div class="aspect-w-4 aspect-h-3 overflow-hidden relative">
                <img src="${item.gambar}" alt="${item.nama}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy">
                ${item.badge ? `<span class="absolute top-3 right-3 bg-accent text-white text-xs font-bold px-2 py-1 rounded shadow">${item.badge}</span>` : ''}
            </div>
            <div class="p-4 md:p-5">
                <h3 class="font-poppins font-semibold text-lg md:text-xl text-secondary mb-2">${item.nama}</h3>
                <p class="font-poppins font-bold text-primary text-lg mb-4">${formatRupiah(item.harga)}</p>
                <a href="${getWhatsAppLink(item.nama)}" target="_blank" rel="noopener noreferrer" class="block w-full text-center bg-primary hover:bg-yellow-500 text-secondary font-semibold py-2 rounded-lg transition-colors">
                    Pesan
                </a>
            </div>
        </div>
    `).join('');
};

// Render Full Menu
const renderFullMenu = (items) => {
    const container = document.getElementById('full-menu-container');
    if (!container) return;

    if (items.length === 0) {
        container.innerHTML = `
            <div class="col-span-full py-12 text-center">
                <div class="text-4xl mb-4">🔍</div>
                <h3 class="text-xl font-semibold text-secondary mb-2">Menu tidak ditemukan</h3>
                <p class="text-textLight">Coba cari dengan kata kunci lain.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = items.map(item => `
        <div class="bg-white border border-border rounded-xl overflow-hidden group hover:border-primary transition-colors duration-300">
            <div class="aspect-w-1 aspect-h-1 overflow-hidden relative">
                <img src="${item.gambar}" alt="${item.nama}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy">
            </div>
            <div class="p-4">
                <h3 class="font-poppins font-semibold text-base text-secondary mb-1 line-clamp-2" title="${item.nama}">${item.nama}</h3>
                <p class="font-poppins font-bold text-primary mb-3">${formatRupiah(item.harga)}</p>
                <a href="${getWhatsAppLink(item.nama)}" target="_blank" rel="noopener noreferrer" class="block w-full text-center border-2 border-primary text-secondary hover:bg-primary font-semibold py-1.5 rounded-lg transition-colors text-sm">
                    Pesan
                </a>
            </div>
        </div>
    `).join('');
};

// Filter and Search Logic
const initMenuLogic = () => {
    let currentCategory = 'all';
    let currentSearch = '';

    const filterButtons = document.querySelectorAll('.filter-btn');
    const searchInput = document.getElementById('menu-search');

    const updateMenu = () => {
        let filtered = menuData;

        // Apply category filter
        if (currentCategory !== 'all') {
            filtered = filtered.filter(item => item.kategori === currentCategory);
        }

        // Apply search filter
        if (currentSearch) {
            const query = currentSearch.toLowerCase();
            filtered = filtered.filter(item => item.nama.toLowerCase().includes(query));
        }

        renderFullMenu(filtered);
    };

    // Filter Button Click
    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Update active state
            filterButtons.forEach(b => {
                b.classList.remove('bg-primary', 'text-secondary', 'border-primary');
                b.classList.add('bg-transparent', 'text-text', 'border-border');
            });
            e.target.classList.remove('bg-transparent', 'text-text', 'border-border');
            e.target.classList.add('bg-primary', 'text-secondary', 'border-primary');

            currentCategory = e.target.dataset.category;
            updateMenu();
        });
    });

    // Search Input with Debounce
    let timeout = null;
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            clearTimeout(timeout);
            timeout = setTimeout(() => {
                currentSearch = e.target.value;
                updateMenu();
            }, 300);
        });
    }

    // Initial render
    updateMenu();
};

document.addEventListener('DOMContentLoaded', () => {
    renderFeaturedMenu();
    initMenuLogic();
});
