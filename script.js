// Minimal script for dynamic sections (publications, projects toggles)
// Full original logic can be restored if needed

document.addEventListener('DOMContentLoaded', function() {
    // Toggle buttons for publications and projects
    const selectedBtn = document.getElementById('selectedBtn');
    const allBtn = document.getElementById('allBtn');
    const selectedProjectsBtn = document.getElementById('selectedProjectsBtn');
    const allProjectsBtn = document.getElementById('allProjectsBtn');

    function setActive(btn, group) {
        group.forEach(b => b && b.classList.remove('active'));
        if (btn) btn.classList.add('active');
    }

    if (selectedBtn && allBtn) {
        selectedBtn.addEventListener('click', () => setActive(selectedBtn, [selectedBtn, allBtn]));
        allBtn.addEventListener('click', () => setActive(allBtn, [selectedBtn, allBtn]));
    }

    if (selectedProjectsBtn && allProjectsBtn) {
        selectedProjectsBtn.addEventListener('click', () => setActive(selectedProjectsBtn, [selectedProjectsBtn, allProjectsBtn]));
        allProjectsBtn.addEventListener('click', () => setActive(allProjectsBtn, [selectedProjectsBtn, allProjectsBtn]));
    }

    // Smooth scroll for nav
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });
});
