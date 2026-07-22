const signupForm = document.getElementById('signupForm');

if (signupForm) {
  const signupError = document.getElementById('signupError');

  signupForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirm = document.getElementById('signupConfirm').value;

    if (password !== confirm) {
      signupError.textContent = 'Passwords do not match.';
      signupError.hidden = false;
      return;
    }

    storageSet('ophiliaName', name);
    storageSet('ophiliaEmail', email);
    storageSet('ophiliaPassword', password);

    window.location.href = 'login.html';
  });
}

const loginForm = document.getElementById('loginForm');

if (loginForm) {
  const loginError = document.getElementById('loginError');

  loginForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    const savedEmail = storageGet('ophiliaEmail');
    const savedPassword = storageGet('ophiliaPassword');

    if (email !== savedEmail || password !== savedPassword) {
      loginError.textContent = 'Incorrect email or password.';
      loginError.hidden = false;
      return;
    }

    storageSet('ophiliaLoggedIn', 'true');
    window.location.href = '../index.html';
  });
}
