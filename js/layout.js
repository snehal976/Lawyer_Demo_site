// Function to load HTML includes
async function loadIncludes() {
    try {
        // Load Navbar
        const navResponse = await fetch('include/navbar.html');
        const navData = await navResponse.text();
        document.getElementById('navbar-placeholder').innerHTML = navData;

        // Load Footer
        const footerResponse = await fetch('include/footer.html');
        const footerData = await footerResponse.text();
        document.getElementById('footer-placeholder').innerHTML = footerData;

        // Re-initialize icons after loading HTML
        lucide.createIcons();
    } catch (error) {
        console.error('Error loading includes:', error);
    }
}

// Mobile Menu Toggle (Must be global to work with the loaded HTML)
window.toggleMobileMenu = function() {
    const menu = document.getElementById('mobile-menu');
    menu.classList.toggle('hidden');
}

// Execute load on start
document.addEventListener('DOMContentLoaded', loadIncludes);