// Elements
const serviceForm = document.getElementById('serviceForm');
const checkboxes = serviceForm.querySelectorAll('input[type="checkbox"][name="service"]');
const radiosPortfolio = serviceForm.querySelectorAll('input[name="portfolio"]');
const totalPriceElement = document.getElementById('totalPrice');

// Conditional fields
const fillerRadios = serviceForm.querySelectorAll('input[name="fillerType"]');
const fillerInfoDiv = document.getElementById('fillerInfo');
const applicationType = document.getElementById('applicationType');
const portfolioOptions = document.getElementById('portfolioOptions');

// Show filler info if someone else
fillerRadios.forEach(radio => {
  radio.addEventListener('change', () => {
    fillerInfoDiv.style.display = (radio.value === 'other') ? 'block' : 'none';
    document.getElementById('letterAuth').required = (radio.value === 'other');
  });
});

// Show portfolio options if Direct Entry
applicationType.addEventListener('change', () => {
  portfolioOptions.style.display = (applicationType.value === 'directEntry') ? 'block' : 'none';
});

// Calculate total
function updateTotal() {
  let total = 0;

  // Sum checkboxes
  checkboxes.forEach(box => {
    if (box.checked) total += parseInt(box.dataset.price);
  });

  // Add selected portfolio
  radiosPortfolio.forEach(box => {
    if (box.checked) total += parseInt(box.dataset.price);
  });

  // Always add document collection fee
  total += 6000;

  // Service charge: 25% min 15k
  const serviceCharge = Math.max(total * 0.25, 15000);
  total += serviceCharge;

  // VAT 7.5%
  total *= 1.075;

  totalPriceElement.textContent = Math.round(total).toLocaleString();
}

// Event listeners
checkboxes.forEach(box => box.addEventListener('change', updateTotal));
radiosPortfolio.forEach(box => box.addEventListener('change', updateTotal));

// Form submission (Netlify handles)
serviceForm.addEventListener('submit', function(e) {
  updateTotal();
  alert('Form submitted successfully! Total estimated price: ₦' + totalPriceElement.textContent);
});

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});
