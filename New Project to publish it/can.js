// JavaScript for Pepsi Can Page Interactivity

// Modal functionality
const modal = document.getElementById('buy-modal');
const btn = document.getElementById('buy-button');
const span = document.getElementsByClassName('close')[0];

// When the user clicks the button, open the modal
btn.onclick = function () {
    modal.style.display = 'block';
}

// When the user clicks on <span> (x), close the modal
span.onclick = function () {
    modal.style.display = 'none';
}

// When the user clicks anywhere outside of the modal, close it
window.onclick = function (event) {
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}

// Form submission (simple alert for demo)
document.querySelector('#buy-modal form').addEventListener('submit', function (e) {
    e.preventDefault();
    const quantity = document.getElementById('quantity').value;
    const flavor = document.getElementById('flavor').value;
    alert(`Added ${quantity} ${flavor} Pepsi can(s) to cart!`);
    modal.style.display = 'none';
});

// Page load animation
window.addEventListener('load', function () {
    const container = document.querySelector('.container');
    container.style.opacity = '0';
    container.style.transform = 'translateY(20px)';
    container.style.transition = 'opacity 1s ease-out, transform 1s ease-out';
    setTimeout(() => {
        container.style.opacity = '1';
        container.style.transform = 'translateY(0)';
    }, 100);
});

// Hover effects for testimonials
const testimonials = document.querySelectorAll('.highlight');
testimonials.forEach(testimonial => {
    testimonial.addEventListener('mouseenter', function () {
        this.style.transform = 'scale(1.05)';
        this.style.transition = 'transform 0.3s ease';
    });
    testimonial.addEventListener('mouseleave', function () {
        this.style.transform = 'scale(1)';
    });
});

// Tooltip for buy button
const buyBtn = document.getElementById('buy-button');
buyBtn.classList.add('tooltip');
const tooltip = document.createElement('span');
tooltip.className = 'tooltiptext';
tooltip.textContent = 'Click to buy Pepsi!';
buyBtn.appendChild(tooltip);
