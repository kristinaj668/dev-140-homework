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