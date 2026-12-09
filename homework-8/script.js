const button = document.querySelector('#specialButton');
const message = document.querySelector('#specialMessage');

button.addEventListener('click', () => {
    message.textContent = 'I\'m finding that I really enjoy learning about web development and programming. It is a lot of fun to see my code come to life on the screen!';
});

const liveNoteInput = document.querySelector('#live-note');
const noteStatus = document.querySelector('#note-status');

liveNoteInput.addEventListener('input', () => {
    const noteLength = liveNoteInput.value.length;
    noteStatus.textContent = `${noteLength} characters`;

    if (noteLength > 100) {
        noteStatus.classList.add('status-long');
        noteStatus.classList.remove('status-ok');
    } else {
        noteStatus.classList.add('status-ok');
        noteStatus.classList.remove('status-long');
    }
});

const itemInput = document.querySelector('#item-input');
const addItemBtn = document.querySelector('#add-item-btn');
const itemList = document.querySelector('#item-list');

if (itemInput && addItemBtn && itemList) {
  addItemBtn.addEventListener('click', () => {
    const text = itemInput.value.trim();
    if (text === '') {
      return;
    }

    const li = document.createElement('li');
    li.textContent = `${text} `;

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.textContent = 'Delete';
    removeBtn.addEventListener('click', () => {
      li.remove();
    });

    li.appendChild(removeBtn);
    itemList.appendChild(li);

    itemInput.value = '';
    itemInput.focus();
  });
}


const contactForm = document.querySelector('.contact-form');
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const messageInput = document.querySelector('#message');
const subjectInput = document.querySelector('#subject');

const nameError = document.querySelector('#name-error');
const emailError = document.querySelector('#email-error');
const messageError = document.querySelector('#message-error');
const subjectError = document.querySelector('#subject-error');

if (contactForm && nameInput && emailInput && messageInput && subjectInput && nameError && emailError && messageError && subjectError) {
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
    const isSubjectValid = validateField(subjectInput, subjectError, 'Please enter a subject.');

    if (!isNameValid || !isEmailValid || !isMessageValid || !isSubjectValid) {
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

  subjectInput.addEventListener('input', () => {
    validateField(subjectInput, subjectError, 'Please enter a subject.');
  });
}

