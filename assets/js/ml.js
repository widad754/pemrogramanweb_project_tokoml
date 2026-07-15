const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("sidebarOverlay");

document.getElementById("btnToggleSidebar").onclick = () => {
    sidebar.classList.add("active");
    overlay.classList.add("active");
};

document.getElementById("btnCloseSidebar").onclick = () => {
    sidebar.classList.remove("active");
    overlay.classList.remove("active");
};

overlay.onclick = () => {
    sidebar.classList.remove("active");
    overlay.classList.remove("active");
};
