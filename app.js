 function generatePassword() {
      let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";
      let password = "";
      let length = document.getElementById("lengthSlider").value;

      for (let i = 0; i < length; i++) {
        let randomIndex = Math.floor(Math.random() * chars.length);
        password += chars[randomIndex];
      }

      document.getElementById("password").value = password;
    }
    let slider = document.getElementById("lengthSlider");
    let lengthValue = document.getElementById("lengthValue");
    slider.oninput = function() {
      lengthValue.textContent = this.value;
    }