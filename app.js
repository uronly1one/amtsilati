function playEntryTransition() {
  const overlay = document.getElementById('entryOverlay');
  setTimeout(() => {
    overlay.classList.add('hidden');
  }, 900);
}

function switchTab(mode) {
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  const tabLogin = document.getElementById('tabLogin');
  const tabRegister = document.getElementById('tabRegister');
  document.getElementById('statusMsg').textContent = '';

  if (mode === 'login') {
    loginForm.classList.remove('hidden-form');
    registerForm.classList.add('hidden-form');
    tabLogin.classList.add('active');
    tabRegister.classList.remove('active');
  } else {
    registerForm.classList.remove('hidden-form');
    loginForm.classList.add('hidden-form');
    tabRegister.classList.add('active');
    tabLogin.classList.remove('active');
  }
}

function handleAuth(e, type) {
  e.preventDefault();
  const msg = document.getElementById('statusMsg');
  msg.textContent = type + ' berhasil! Mengarahkan ke beranda Amtsilati...';
}

window.addEventListener('DOMContentLoaded', playEntryTransition);
