const  message = document.querySelector("#specialMessage");
const button = document.querySelector("button");

button.addEventListener("click", () => {
  message.textContent = "I am so excited to learn more about JavaScript!";
});

const contactForm = document.querySelector('.contact-form');
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const messageInput = document.querySelector('#message');

const nameError = document.querySelector('#name-error');
const emailError = document.querySelector('#email-error');
const messageError = document.querySelector('#message-error');

if (contactForm && nameInput && emailInput && messageInput && nameError && emailError && messageError) {
  function validateField(input, errorEl, errorMessage) {
    if (input.value.trim() === '') {
      errorEl.textContent = errorMessage;
      input.setAttribute('aria-invalid', 'true');
      return false;
    }
    errorEl.textContent = '';
    input.removeAttribute('aria-invalid');
    return true;
  }

  contactForm.addEventListener('submit', (event) => {
    const isNameValid = validateField(nameInput, nameError, 'Please enter your full name.');
    const isEmailValid = validateField(emailInput, emailError, 'Please enter your email address.');
    const isMessageValid = validateField(messageInput, messageError, 'Please enter a message.');

    if (!isNameValid || !isEmailValid || !isMessageValid) {
      event.preventDefault();
    }
  });

  nameInput.addEventListener('input', () => {
    validateField(nameInput, nameError, 'Please enter your full name.');
  });

  emailInput.addEventListener('input', () => {
    validateField(emailInput, emailError, 'Please enter your email address.');
  });

  messageInput.addEventListener('input', () => {
    validateField(messageInput, messageError, 'Please enter a message.');
  });
}