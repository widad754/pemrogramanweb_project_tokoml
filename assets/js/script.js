(function() {
    'use strict';

    // ========== DOM ELEMENTS ==========
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    const btnToggle = document.getElementById('btnToggleSidebar');
    const mainContent = document.getElementById('mainContent');
    const sidebarNavLinks = document.querySelectorAll('.sidebar-nav .nav-link');
    const notificationBell = document.getElementById('notificationBell');
    const navbarPageTitle = document.getElementById('navbarPageTitle');

    // ========== STATE ==========
    let sidebarVisible = window.innerWidth > 768;

    // ========== PAGE TITLES MAPPING ==========
    const pageTitles = {
        'dashboard': '📊 Panel Admin <span>MLBB</span>',
        'orders': '📦 Pesanan <span>MLBB</span>',
        'stock': '💎 Stok Diamond <span>MLBB</span>',
        'customers': '👥 Pelanggan <span>MLBB</span>',
        'reports': '📈 Laporan <span>MLBB</span>',
        'vouchers': '🏷️ Promo & Voucher <span>MLBB</span>',
        'history': '🕰️ Riwayat Top Up <span>MLBB</span>',
        'settings': '⚙️ Pengaturan <span>MLBB</span>'
    };

    // ========== NAVIGASI HALAMAN ==========
    function navigateToPage(pageName) {
        // Sembunyikan semua halaman
        document.querySelectorAll('.page-section').forEach(function(section) {
            section.classList.remove('active');
        });

        // Tampilkan halaman yang dipilih
        const targetPage = document.getElementById('page-' + pageName);
        if (targetPage) {
            targetPage.classList.add('active');
            targetPage.scrollIntoView({ behavior: 'smooth', block: 'start' });
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // Update judul navbar
        if (pageTitles[pageName]) {
            navbarPageTitle.innerHTML = pageTitles[pageName];
        }

        // Update active state sidebar
        sidebarNavLinks.forEach(function(link) {
            link.classList.remove('active');
            link.removeAttribute('aria-current');
            if (link.getAttribute('data-page') === pageName) {
                link.classList.add('active');
                link.setAttribute('aria-current', 'page');
            }
        });

        console.log('📄 Navigasi ke: ' + pageName);
    }

    // ========== SIDEBAR UI ==========
    function updateSidebarUI() {
        if (sidebarVisible) {
            sidebar.classList.remove('hidden');
            btnToggle.classList.add('sidebar-open');
            mainContent.classList.toggle('expanded', window.innerWidth <= 768);
            overlay.classList.toggle('show', window.innerWidth <= 768);
            document.body.style.overflow = window.innerWidth <= 768 ? 'hidden' : '';
        } else {
            sidebar.classList.add('hidden');
            btnToggle.classList.remove('sidebar-open');
            mainContent.classList.add('expanded');
            overlay.classList.remove('show');
            document.body.style.overflow = '';
        }
    }

    function toggleSidebar() {
        sidebarVisible = !sidebarVisible;
        updateSidebarUI();
        console.log('🍔 Sidebar ' + (sidebarVisible ? 'dibuka' : 'ditutup'));
    }

    function closeSidebar() {
        if (sidebarVisible) {
            sidebarVisible = false;
            updateSidebarUI();
        }
    }

    // ========== EVENT LISTENERS ==========

    // Tombol burger
    btnToggle.addEventListener('click', function(e) {
        e.stopPropagation();
        toggleSidebar();
    });

    // Overlay
    overlay.addEventListener('click', function() {
        if (window.innerWidth <= 768) {
            closeSidebar();
        }
    });

    // Klik sidebar navigasi
    sidebarNavLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const pageName = this.getAttribute('data-page');
            navigateToPage(pageName);

            // Di mobile, tutup sidebar setelah klik
            if (window.innerWidth <= 768) {
                closeSidebar();
            }
        });
    });

    // Link "Lihat Semua" di dashboard mengarah ke pesanan
    document.querySelectorAll('.nav-to-orders').forEach(function(link) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            navigateToPage('orders');
        });
    });

    // Swipe untuk menutup sidebar di mobile
    let touchStartX = 0;
    sidebar.addEventListener('touchstart', function(e) {
        touchStartX = e.touches[0].clientX;
    }, { passive: true });

    sidebar.addEventListener('touchmove', function(e) {
        if (e.touches[0].clientX - touchStartX < -50 && window.innerWidth <= 768) {
            closeSidebar();
        }
    }, { passive: true });

    // Resize handler dengan debounce
    let resizeTimeout;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(function() {
            if (window.innerWidth > 768) {
                sidebarVisible = true;
            } else {
                sidebarVisible = false;
            }
            updateSidebarUI();
        }, 150);
    });

    // Escape key untuk menutup sidebar
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && sidebarVisible && window.innerWidth <= 768) {
            closeSidebar();
        }
    });

    // Klik main content untuk menutup sidebar di mobile
    mainContent.addEventListener('click', function(e) {
        if (window.innerWidth <= 768 && sidebarVisible && !btnToggle.contains(e.target)) {
            closeSidebar();
        }
    });

    // Notifikasi
    notificationBell.addEventListener('click', function(e) {
        e.preventDefault();
        const badge = this.querySelector('.badge-notif');
        const count = parseInt(badge.textContent);
        if (count > 0) {
            badge.textContent = '0';
            alert('🔔 ' + count + ' notifikasi telah dibaca.');
        } else {
            alert('🔔 Tidak ada notifikasi baru.');
        }
    });

    // ========== INISIALISASI ==========
    updateSidebarUI();
    console.log('✅ Admin Panel MLBB siap digunakan.');
    console.log('📄 8 halaman siap: Dashboard, Pesanan, Stok Diamond, Pelanggan, Laporan, Promo & Voucher, Riwayat Top Up, Pengaturan');
    console.log('🍔 Tombol burger berfungsi di semua mode (PC, iPad, Tablet, Mobile).');
})();