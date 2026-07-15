<aside class="sidebar" id="sidebar">

    <div class="sidebar-header">
        <div class="d-flex align-items-center gap-2">
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/Mobile_Legends_Bang_Bang_Logo.svg/512px-Mobile_Legends_Bang_Bang_Logo.svg.png">
            <div>
                <h5>ML<span>Diamond</span></h5>
                <small>Admin Panel</small>
            </div>
        </div>

        <!-- CLOSE BUTTON -->
        <button id="btnCloseSidebar" class="btn-close-sidebar">
            <i class="fas fa-times"></i>
        </button>
    </div>

    <nav class="sidebar-nav">

        <a class="<?= ($page == 'dashboard') ? 'active' : '' ?>"
           href="?page=dashboard">
            <i class="bi bi-house-door-fill"></i>
            Dashboard
        </a>

        <a class="<?= ($page == 'orders') ? 'active' : '' ?>"
           href="?page=orders">
            <i class="fas fa-shopping-cart"></i>
            Pesanan
        </a>

        <a class="<?= ($page == 'stock') ? 'active' : '' ?>"
           href="?page=stock">
            <i class="fas fa-coins"></i>
            Stok
        </a>

        <a class="<?= ($page == 'customers') ? 'active' : '' ?>"
           href="?page=customers">
            <i class="fas fa-users"></i>
            Pelanggan
        </a>

        <a class="<?= ($page == 'laporan') ? 'active' : '' ?>"
           href="?page=laporan">
            <i class="fas fa-chart-bar"></i>
            Laporan
        </a>

        <a class="<?= ($page == 'vouchers') ? 'active' : '' ?>"
           href="?page=vouchers">
            <i class="fas fa-tags"></i>
            Voucher
        </a>

        <a class="<?= ($page == 'history') ? 'active' : '' ?>"
           href="?page=history">
            <i class="fas fa-history"></i>
            Riwayat
        </a>

        <a class="<?= ($page == 'settings') ? 'active' : '' ?>"
           href="?page=settings">
            <i class="fas fa-cog"></i>
            Pengaturan
        </a>

    </nav>

</aside>