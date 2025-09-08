// Menú móvil
const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", () => {
  menu.classList.toggle("show");
});

// Botón CTA que hace scroll 
const ctaBtn = document.getElementById("cta-btn");
ctaBtn.addEventListener("click", () => {
  document.getElementById("productos").scrollIntoView({ behavior: "smooth" });
});

// Botones de compra
const buyButtons = document.querySelectorAll(".buy-btn");
buyButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    alert("Producto añadido al carrito ✅");
  });
});
// Modal de login-registro
const openLoginModal = document.getElementById("open-login-modal");
const loginModal = document.getElementById("login-modal");
const closeLoginModal = document.getElementById("close-login-modal");
const tabLogin = document.getElementById("tab-login");
const tabRegister = document.getElementById("tab-register");
const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");

// Abrir modal
openLoginModal.addEventListener("click", () => {
  loginModal.style.display = "flex";
  tabLogin.classList.add("active");
  tabRegister.classList.remove("active");
  loginForm.style.display = "flex";
  registerForm.style.display = "none";
});

// Cerrar modal
closeLoginModal.addEventListener("click", () => {
  loginModal.style.display = "none";
});

// Cambiar entre tabs
tabLogin.addEventListener("click", () => {
  tabLogin.classList.add("active");
  tabRegister.classList.remove("active");
  loginForm.style.display = "flex";
  registerForm.style.display = "none";
});
tabRegister.addEventListener("click", () => {
  tabRegister.classList.add("active");
  tabLogin.classList.remove("active");
  loginForm.style.display = "none";
  registerForm.style.display = "flex";
});

// Cerrar modal al hacer click fuera del contenido
window.addEventListener("click", (e) => {
  if (e.target === loginModal) {
    loginModal.style.display = "none";
  }
});

// Validación de inicio de sesión
const loginEmail = document.getElementById("login-email");
const loginPassword = document.getElementById("login-password");
const emailError = document.getElementById("email-error");
const passwordError = document.getElementById("password-error");
const loginSuccess = document.getElementById("login-success");

loginForm.addEventListener("submit", function (e) {
  e.preventDefault();
  let valid = true;
  emailError.textContent = "";
  passwordError.textContent = "";
  loginSuccess.textContent = "";

  if (!loginEmail.value) {
    emailError.textContent = "El correo es obligatorio.";
    valid = false;
  } else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(loginEmail.value)) {
    emailError.textContent = "Ingresa un correo válido.";
    valid = false;
  }
  if (!loginPassword.value) {
    passwordError.textContent = "La contraseña es obligatoria.";
    valid = false;
  } else if (loginPassword.value.length < 6) {
    passwordError.textContent = "La contraseña debe tener al menos 6 caracteres.";
    valid = false;
  }
  if (valid) {
    loginSuccess.textContent = "¡Inicio de sesión exitoso!";
    loginForm.reset();
  }
});

// Validación de registro
const registerEmail = document.getElementById("register-email");
const registerPassword = document.getElementById("register-password");
const registerPassword2 = document.getElementById("register-password2");
const registerBirthdate = document.getElementById("register-birthdate");
const registerEmailError = document.getElementById("register-email-error");
const registerPasswordError = document.getElementById("register-password-error");
const registerPassword2Error = document.getElementById("register-password2-error");
const registerBirthdateError = document.getElementById("register-birthdate-error");
const registerSuccess = document.getElementById("register-success");
const registerDiscountMessage = document.getElementById("register-discount-message");

registerEmail.addEventListener("input", function () {
  if (registerEmail.value.endsWith("@duocuc.cl")) {
    registerDiscountMessage.textContent = "¡Tienes 20% de descuento por ser usuario Duoc!";
  } else {
    registerDiscountMessage.textContent = "";
  }
});

registerForm.addEventListener("submit", function (e) {
  e.preventDefault();
  let valid = true;
  registerEmailError.textContent = "";
  registerPasswordError.textContent = "";
  registerPassword2Error.textContent = "";
  registerBirthdateError.textContent = "";
  registerSuccess.textContent = "";

  // Validación de correo
  if (!registerEmail.value) {
    registerEmailError.textContent = "El correo es obligatorio.";
    valid = false;
  } else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(registerEmail.value)) {
    registerEmailError.textContent = "Ingresa un correo válido.";
    valid = false;
  }

  // Validación de contraseña
  if (!registerPassword.value) {
    registerPasswordError.textContent = "La contraseña es obligatoria.";
    valid = false;
  } else if (registerPassword.value.length < 6) {
    registerPasswordError.textContent = "La contraseña debe tener al menos 6 caracteres.";
    valid = false;
  }

  // Validación de repetir contraseña
  if (!registerPassword2.value) {
    registerPassword2Error.textContent = "Repite la contraseña.";
    valid = false;
  } else if (registerPassword.value !== registerPassword2.value) {
    registerPassword2Error.textContent = "Las contraseñas no coinciden.";
    valid = false;
  }

  // Validación de mayoría de edad
  if (!registerBirthdate.value) {
    registerBirthdateError.textContent = "La fecha de nacimiento es obligatoria.";
    valid = false;
  } else {
    const birthDate = new Date(registerBirthdate.value);
    const today = new Date();
    const age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    if (age < 18) {
      registerBirthdateError.textContent = "Debes ser mayor de 18 años para registrarte.";
      valid = false;
    }
  }

  if (valid) {
    registerSuccess.textContent = "¡Registro exitoso!";
    registerForm.reset();
    registerDiscountMessage.textContent = "";
  }
});
// Formulario de contacto
const contactForm = document.querySelector('.contact-form');
const contactEmail = document.getElementById('contact-email');
const contactMessage = document.getElementById('contact-message');
const contactEmailError = document.getElementById('contact-email-error');
const contactMessageError = document.getElementById('contact-message-error');
const contactSuccess = document.getElementById('contact-success');

if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    let valid = true;
    contactEmailError.textContent = '';
    contactMessageError.textContent = '';
    contactSuccess.textContent = '';

    if (!contactEmail.value) {
      contactEmailError.textContent = 'El correo es obligatorio.';
      valid = false;
    } else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(contactEmail.value)) {
      contactEmailError.textContent = 'Ingresa un correo válido.';
      valid = false;
    }
    if (!contactMessage.value) {
      contactMessageError.textContent = 'El mensaje es obligatorio.';
      valid = false;
    }
    if (valid) {
      contactSuccess.textContent = '¡Tu mensaje ha sido enviado!';
      contactForm.reset();
    }
  });
}
// Modal de contacto
const openContactModal = document.getElementById('open-contact-modal');
const contactModal = document.getElementById('contact-modal');
const closeContactModal = document.getElementById('close-contact-modal');

if (openContactModal && contactModal && closeContactModal) {
  openContactModal.addEventListener('click', function(e) {
    e.preventDefault();
    contactModal.style.display = 'flex';
  });
  closeContactModal.addEventListener('click', function() {
    contactModal.style.display = 'none';
  });
  window.addEventListener('click', function(e) {
    if (e.target === contactModal) {
      contactModal.style.display = 'none';
    }
  });
}