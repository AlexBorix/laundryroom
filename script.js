document.addEventListener('DOMContentLoaded', function () {
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '0.5rem 0';
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        } else {
            navbar.style.padding = '1rem 0';
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        }
    });

    // Form Redirection to WhatsApp
    const collectForm = document.getElementById('collectForm');
    if (collectForm) {
        collectForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Get form values
            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            const address = document.getElementById('address').value;
            const laundryType = document.getElementById('laundryType').value;
            const date = document.getElementById('date').value;

            // WhatsApp number (from the image provided)
            const whatsappNumber = "22653535333";

            // Construct the message
            const message = `Bonjour Laundry Room ! 👋✨%0A%0A` +
                `Je souhaite demander une collecte de linge :%0A%0A` +
                `👤 *Nom :* ${name}%0A` +
                `📞 *Téléphone :* ${phone}%0A` +
                `📍 *Adresse :* ${address}%0A` +
                `🧺 *Type de linge :* ${laundryType}%0A` +
                `📅 *Date souhaitée :* ${date}%0A%0A` +
                `Merci de me reconfirmer l'heure du passage.`;

            // Open WhatsApp
            window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
        });
    }

    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });

                // Close mobile menu if open
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse.classList.contains('show')) {
                    const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                    bsCollapse.hide();
                }
            }
        });
    });
});
