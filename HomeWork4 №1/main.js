document.addEventListener('DOMContentLoaded', () => {
  const emailInput = document.getElementById('emailInput');
  const checkButton = document.getElementById('checkButton');
  const emailHint = document.getElementById('emailHint');

  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  window.validateEmail = function () {
    const email = emailInput.value.trim();
    const isValid = emailRegex.test(email);

    if (isValid) {
      
      emailInput.classList.remove('input-invalid');
      emailInput.classList.add('input-valid');
      emailHint.textContent = 'Email корректен';
      emailHint.classList.remove('hint-invalid');
      emailHint.classList.add('hint-valid');
      checkButton.disabled = false;
    } else {
     
      emailInput.classList.remove('input-valid');
      emailInput.classList.add('input-invalid');
      emailHint.textContent = 'Пожалуйста, введите корректный email';
      emailHint.classList.remove('hint-valid');
      emailHint.classList.add('hint-invalid');
      checkButton.disabled = true;
    }
  };

  window.showAlert = function () {
    const email = emailInput.value.trim();
    if (emailRegex.test(email)) {
      alert('Введённый email: ' + email);
    }
  };

  
  validateEmail();
});
