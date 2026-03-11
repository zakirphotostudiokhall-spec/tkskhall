// Interactive elements for the School Website

document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const admissionForm = document.getElementById('admissionForm');

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Form Submission Handling
    if (admissionForm) {
        admissionForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Collect form data
            const formData = new FormData(admissionForm);
            const data = Object.fromEntries(formData.entries());
            
            console.log('Form Submitted:', data);
            
            // Professional feedback to user
            const submitBtn = admissionForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerText;
            
            submitBtn.disabled = true;
            submitBtn.innerText = 'Submitting...';
            
            // Simulate API call
            setTimeout(() => {
                alert(`Thank you, ${data.parentName}! The admission application for ${data.firstName} ${data.lastName} for Class ${data.class} has been submitted successfully. Our admission office will contact you soon.`);
                
                admissionForm.reset();
                submitBtn.disabled = false;
                submitBtn.innerText = originalText;
                
                // Scroll to top of form
                admissionForm.scrollIntoView({ behavior: 'smooth' });
            }, 1500);
        });
    }

    // Intersection Observer for animations on scroll
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply animation to sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.add('fade-in'); // Simple entrance
    });
});
