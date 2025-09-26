document.getElementById("loginForm").addEventListener("submit", function(e) {
      e.preventDefault();

      const usuario = document.getElementById("username").value;
      const clave = document.getElementById("password").value;
      const errorMsg = document.getElementById("error-message");

      // Usuario y contraseña predefinidos
      const userValido = "natalia";
      const passValido = "1234";

      if (usuario === userValido && clave === passValido) {
        window.location.href = "wlom.html";
      } else {
        errorMsg.textContent = "Usuario o contraseña incorrectos.";
      }
    });