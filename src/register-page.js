/**
 * HomePage Component - Acts like a "Page" and can be used in the router in main.js
 * Render function to inject content into an HTML element
 * @param {*} element - HTML element target container
 * @param {*} params - optional values, objects or functions needed to render on the page
 */

import {register} from './lib/user-service.js';

/**
 * Validate all registration fields
 * @param {*} gamerTag 
 * @param {*} email 
 * @param {*} password 
 * @param {*} confirmPassword 
 * @returns 
 */
function validate(gamerTag, email, password, confirmPassword)
{
  if (!gamerTag)
    return "Gamertag is required";
  if (!email)
    return "Email is required";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return "Please enter a valid email address";
  if (!password)
    return "Password is required";
  if (password.length < 10)
    return "Password must be at least 10 characters";
  if (!/[A-Z]/.test(password))
    return "Password must have at least one uppercase letter";
  if (!/[0-9]/.test(password))
    return "Password must have at least one number";
  if (password !== confirmPassword)
    return "Passwords must match";
  return null;
}

export default function renderRegisterPage(
  element = document.createElement('div'), /*default - new div element*/
  params = { title: 'Register' } /*default - object with title property*/
) {
  //set the content for the home page
  element.innerHTML = `
    <div class=container mt-4" style="max-width:540px">
        <div>
            <h1 class=mt-3><img src="/sp.jpg" class="img-thumbnail" alt="Saskpolytech Logo" />
            ${params.title}</h1>
        </div>
        <form id="register" novalidate>

          <div class="mb-3">
            <label for="gamertag" class="form-label">Gamer Tag</label>
            <input type="text" class="form-control" id="gamerTag" />
          </div>

          <div class="mb-3">
            <label for="email" class="form-label">E-Mail</label>
            <input type="text" class="form-control" id="email" />
          </div>

          <div class="mb-3">
            <label for="password" class="form-label">Password</label>
              <div class="input-group">
                <input type="password" id="password" class="form-control" aria-describedby="passwordHelpBlock">
                <button id="toggle-password" type="button" class="d-none"
                    aria-label="Show password as plain text. Warning: this will display your password on the screen.">
                    </button>
                <div id="passwordHelpBlock" class="form-text">
                  Your password must be at least 10 characters long, contain at least one uppercase letter, and at least one number
                </div>
              </div>
          </div>
          

          <div class "mb-3">
            <label for="confirmPassword" class="form-label">Confirm Password</label>
              <div class="input-group">
                <input type="password" id="confirmPassword" class="form-control" aria-describedby="passwordHelpBlock">
                <button id="toggle-password2" type="button" class="d-none"
                    aria-label="Show password as plain text. Warning: this will display your password on the screen.">
              </button>
              </div>
          </div>

          <div class="mb-3">
                <label class="form-label">Choose your Avatar</label>
                  <div class="d-flex gap-2 flex-wrap justify-content-center">
                    <div>
                      <input type="radio" class="btn-check" name="avatarName" id="avatar-bison" value="bison" checked />
                      <label class="btn btn-outline-primary p-1" for="avatar-bison">
                        <img src="/images/bison.png" alt="Bison" style=width:64px;height:64px;object-fit:contain
                      </label>
                    </div>

                    <div>
                      <input type="radio" class="btn-check" name="avatarName" id="avatar-deer" value="deer" />
                      <label class="btn btn-outline-primary p-1" for="avatar-deer">
                        <img src="/images/deer.png" alt="Deer" style=width:64px;height:64px;object-fit:contain
                      </label>
                    </div>

                    <div>
                      <input type="radio" class="btn-check" name="avatarName" id="avatar-elephant" value="elephant" />
                      <label class="btn btn-outline-primary p-1" for="avatar-elephant">
                        <img src="/images/elephant.png" alt="Elephant" style=width:64px;height:64px;object-fit:contain
                      </label>
                    </div>

                    <div>
                      <input type="radio" class="btn-check" name="avatarName" id="avatar-monkey" value="monkey" />
                      <label class="btn btn-outline-primary p-1" for="avatar-monkey">
                        <img src="/images/monkey.png" alt="Monkey" style=width:64px;height:64px;object-fit:contain
                      </label>
                    </div>

                    <div>
                      <input type="radio" class="btn-check" name="avatarName" id="avatar-squirrel" value="squirrel" />
                      <label class="btn btn-outline-primary p-1" for="avatar-squirrel">
                        <img src="/images/squirrel.png" alt="Squirrel" style=width:64px;height:64px;object-fit:contain
                      </label>
                    </div>

                    <div>
                      <input type="radio" class="btn-check" name="avatarName" id="avatar-tiger" value="tiger" />
                      <label class="btn btn-outline-primary p-1" for="avatar-tiger">
                        <img src="/images/tiger.png" alt="Tiger" style=width:64px;height:64px;object-fit:contain
                      </label>
                    </div>
                  </div>
          </div>

          <div id="registerMessage" class="mb-3"></div>
          <button type="submit" class="btn btn-primary w-100" type="submit" id="submit">Register</button>
          </form>
          <p class="mt-3 text-center">Already have an account? <a href="/login">Log in!</a></p>
    </div>
    `;


      document.querySelector("#register").addEventListener("submit", async (event) => {
      event.preventDefault();
        // Obtain fields from the form
      const gamerTag = document.querySelector("#gamerTag").value;
      const email = document.querySelector("#email").value.trim();
      const password = document.querySelector("#password").value;
      const confirmPassword = document.querySelector("#confirmPassword").value;
      const profilePicture = document.querySelector("input[name='avatarName']:checked").value;
      const message = document.querySelector("#registerMessage");

      // validation before going to the API
      const validationError = validate(gamerTag, email, password, confirmPassword);
        if (validationError) {
            message.className = 'alert alert-danger';
            message.textContent = validationError;
            return;
        }
    
      const user = await register(email, password, gamerTag, profilePicture)
    
      // if no user is returned from register in user-servie.js
      if (!user) {
        message.className = "alert alert-danger";
        message.textContent = "Registration failed. Please try again.";
      } else if (user.emailTaken) { // if user email is already taken
        message.className = "alert alert-danger";
        message.textContent = "Error: that email is already taken!";
      } else { // set localstorage and redirect to home page
        localStorage.setItem('currentUser', JSON.stringify(user));
        window.location.href = "/";
      }
    });

  /*!
 * Bootstrap Show Password Toggle v1.4.1
 * Copyright 2020-2023 C.Oliff
 * Licensed under MIT (https://github.com/coliff/bootstrap-show-password-toggle/blob/main/LICENSE)
 * 
 * Show password toggle for the password field only
 */
let ShowPasswordToggle = document.querySelector("[type='password']");
ShowPasswordToggle.onclick = function () {
  document.querySelector("[type='password']").classList.add("input-password");
  document.getElementById("toggle-password").classList.remove("d-none");

  const passwordInput = document.querySelector("[type='password']");
  const togglePasswordButton = document.getElementById("toggle-password");

  togglePasswordButton.addEventListener("click", togglePassword);
  function togglePassword() {
    if (passwordInput.type === "password") {
      passwordInput.type = "text";
      togglePasswordButton.setAttribute("aria-label", "Hide password.");
    } else {
      passwordInput.type = "password";
      togglePasswordButton.setAttribute(
        "aria-label",
        "Show password as plain text. " +
          "Warning: this will display your password on the screen."
      );
    }
  }
};

/*!
 * Bootstrap Show Password Toggle v1.4.1
 * Copyright 2020-2023 C.Oliff
 * Licensed under MIT (https://github.com/coliff/bootstrap-show-password-toggle/blob/main/LICENSE)
 * 
 * Show password for the confirm toggle button only
 */
let ShowConfirmPasswordToggle = document.getElementById("confirmPassword");
ShowConfirmPasswordToggle.onclick = function () {
  document.getElementById("confirmPassword").classList.add("input-password");
  document.getElementById("toggle-password2").classList.remove("d-none");

  const passwordInput = document.getElementById("confirmPassword");
  const togglePasswordButton = document.getElementById("toggle-password2");

  togglePasswordButton.addEventListener("click", togglePassword);
  function togglePassword() {
    if (passwordInput.type === "password") {
      passwordInput.type = "text";
      togglePasswordButton.setAttribute("aria-label", "Hide password.");
    } else {
      passwordInput.type = "password";
      togglePasswordButton.setAttribute(
        "aria-label",
        "Show password as plain text. " +
          "Warning: this will display your password on the screen."
      );
    }
  }
};


  //return the element in case it is needed for further logic
  return element;
};