/**
 * HomePage Component - Acts like a "Page" and can be used in the router in main.js
 * Render function to inject content into an HTML element
 * @param {*} element - HTML element target container
 * @param {*} params - optional values, objects or functions needed to render on the page
 */

import {login} from './lib/user-service.js';

export default function renderLoginPage(
element = document.createElement('div'), /*default - new div element*/
params = { title: 'Login' } /*default - object with title property*/
) {
    //set the content for the home page
    element.innerHTML = `
    <div class=container mt-4" style="max-width:540px">
        <div>
            <h1 class=mt-3><img src="/sp.jpg" class="img-thumbnail" alt="Saskpolytech Logo" />
            ${params.title}</h1>
        </div>

        <form onsubmit="return false;" id=login-form>
            <div class="mb-3">
                <label for="email" class="form-label">Email</label>
                <input type="email" class="form-control" id="email" placeholder="Enter your email">
            </div>
            <div class="mb-3">
            <label for="password" class="form-label">Password</label>
                <div class="input-group">
                    <input type="password" class="form-control"  id="password" placeholder="Enter your password">
                    <button id="toggle-password" type="button" class="d-none"
                    aria-label="Show password as plain text. Warning: this will display your password on the screen.">
                    </button>
                </div>
            </div>
            <div id="login-message" class="mb-3"></div>
            <input class="btn btn-primary w-100" type="submit" id="submit" value="Login">
            <p class="mt-3 text-center">No account? <a id="registerLink" href="/register">Register here!</a></p>
        </form>
    </div>
        `;


        const form = document.getElementById("login-form");
        form.addEventListener("submit", async (event) => {
            event.preventDefault();

            // Obtain fields from the login-form
            const emailInput = document.querySelector("#email").value.trim();
            const passwordInput = document.querySelector("#password").value;
            const message = document.querySelector("#login-message");
            
            // call login With the fields, accesses user-service.js login function
            const user = await login(emailInput, passwordInput);

            // if user is not returned, call an alert and error message
            if (!user.length) {
                message.className = 'alert alert-danger';
                message.textContent = 'Error: Incorrect email and password'
            }
            else { // set localstorage currentUser to the stringify json of the returned user, and send back to home page
                localStorage.setItem('currentUser', JSON.stringify(user[0]));
                window.location.href = "/";
            }
        });
        

    /*!
 * Bootstrap Show Password Toggle v1.4.1
 * Copyright 2020-2023 C.Oliff
 * Licensed under MIT (https://github.com/coliff/bootstrap-show-password-toggle/blob/main/LICENSE)
 */

var ShowPasswordToggle = document.querySelector("[type='password']");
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

    //return the element in case it is needed for further logic
    return element;
};