const STORAGE_KEY = 'registroUsuariosParcial';

function getUsers() {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
}

function saveUsers(users) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

function validateField(value, regex, feedbackElement, message) {
  const normalized = value.trim();
  const isValid = regex.test(normalized);
  feedbackElement.textContent = isValid ? '' : message;
  feedbackElement.previousElementSibling?.classList.toggle('is-invalid', !isValid);
  feedbackElement.previousElementSibling?.classList.toggle('is-valid', isValid);
  return isValid;
}

function renderUsers() {
  const table = document.getElementById('usersTable');
  const body = document.getElementById('usersTableBody');
  const emptyState = document.getElementById('emptyState');

  if (!table || !body || !emptyState) return;

  const users = getUsers();

  if (!users.length) {
    table.classList.add('d-none');
    emptyState.classList.remove('d-none');
    return;
  }

  emptyState.classList.add('d-none');
  table.classList.remove('d-none');

  body.innerHTML = users
    .map(
      (user, index) => `
        <tr>
          <th scope="row">${index + 1}</th>
          <td>${user.fullName}</td>
          <td>${user.email}</td>
          <td>${user.phone}</td>
          <td>${user.age}</td>
          <td>${user.registerDate}</td>
        </tr>
      `
    )
    .join('');
}

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('registerForm');

  if (form) {
    const fields = [
      {
        id: 'fullName',
        regex: /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]{3,40}$/,
        message: 'Ingresa un nombre válido (solo letras y espacios).'
      },
      {
        id: 'email',
        regex: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        message: 'Ingresa un correo electrónico válido.'
      },
      {
        id: 'phone',
        regex: /^\+?[0-9]{7,15}$/,
        message: 'Ingresa un teléfono con 7 a 15 dígitos.'
      },
      {
        id: 'age',
        regex: /^(1[8-9]|[2-9]\d)$/,
        message: 'La edad debe ser mayor o igual a 18.'
      },
      {
        id: 'password',
        regex: /^(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,}$/,
        message: 'La contraseña debe tener mínimo 8 caracteres, una mayúscula y un número.'
      }
    ];

    fields.forEach(({ id, regex, message }) => {
      const input = document.getElementById(id);
      const feedback = input?.nextElementSibling;

      input?.addEventListener('input', () => {
        validateField(input.value, regex, feedback, message);
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      let isValid = true;

      fields.forEach(({ id, regex, message }) => {
        const input = document.getElementById(id);
        const feedback = input?.nextElementSibling;
        if (input && feedback) {
          isValid = validateField(input.value, regex, feedback, message) && isValid;
        }
      });

      if (!isValid) {
        return;
      }

      const newUser = {
        id: Date.now(),
        fullName: document.getElementById('fullName').value.trim(),
        email: document.getElementById('email').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        age: document.getElementById('age').value.trim(),
        registerDate: new Date().toLocaleDateString('es-ES')
      };

      const users = getUsers();
      users.push(newUser);
      saveUsers(users);
      form.reset();
      window.location.href = 'users.html';
    });
  }

  renderUsers();
});
