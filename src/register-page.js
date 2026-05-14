/**
 * HomePage Component - Acts like a "Page" and can be used in the router in main.js
 * Render function to inject content into an HTML element
 * @param {*} element - HTML element target container
 * @param {*} params - optional values, objects or functions needed to render on the page
 */

import {register} from './lib/user-service.js';

const AVATARS = [

];

function validate(gamerTag, email, password, confirmPassword)
{
  if (!gamerTag)
    return "Gamertag is required";
  if (!email)
    return "Email is required";
  if (!password)
    return "Password is required";
  if (password !== confirmPassword)
    return "Passwords must match";
  if (!/[A-Z]/.test(password))
    return "Password must have at least one uppercase letter";
  if (!/[0-9]/.test(password))
    return "Password must have at least one number";
  if (password.length() <= 10)
    return "Password must be at least 10 characters";
}

export default function renderRegisterPage(
  element = document.createElement('div'), /*default - new div element*/
  params = { title: 'Register' } /*default - object with title property*/
) {
  //set the content for the home page
  element.innerHTML = `
    <div class=container mt-4" style="max-width:540px">
        <h1><img src="/sp.jpg" class="logo vanilla" alt="Saskpolytech Logo" />
        ${params.title}</h1>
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
            <input type="password" id="password" class="form-control" aria-describedby="passwordHelpBlock">
            <div id="passwordHelpBlock" class="form-text">
              Your password must be at least 10 characters long, contain at least one uppercase letter, and at least one number
            </div>
          </div>

          <label for="confirmPassword" class="form-label">Confirm Password</label>
          <input type="confirmPassword" id="confirmPassword" class="form-control" >

          <div class="mb-3">
                <label class="form-label">Choose your Avatar</label>

                <input type="radio" class="btn-check" name="options-base" id="option5" autocomplete="off" checked>
                <label class="btn" for="option5">Checked</label>

                <input type="radio" class="btn-check" name="options-base" id="option6" autocomplete="off">
                <label class="btn" for="option6">Radio</label>

                <input type="radio" class="btn-check" name="options-base" id="option7" autocomplete="off">
                <label class="btn" for="option7">Radio</label>

                <input type="radio" class="btn-check" name="options-base" id="option8" autocomplete="off">
                <label class="btn" for="option8">Radio</label>
          </div>

          <div id="registerMessage" class="mb-3"></div>
          <input class="btn btn-primary" type="submit" id="submit" value="Register">
          </form>
          <p class="mt-3 text-center">Already have an account? <a href="/login">Log in!</a></p>
    </div>
    `;


    const form = document.getElementById("register");
    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      // Obtain fields from the form
      const gamerTag = document.querySelector("#gamerTag").value;
      const email = document.querySelector("#email").value.trim();
      const password = document.querySelector("#password").value;
      const confirmPassword = document.querySelector("#confirmPassword").value;
      const message = document.querySelector("#registerMessage");

      // validation before going to the API
      const validationError = validate(gamerTag, email, password, confirmPass, avatarId);
        if (validationError) {
            message.className = 'alert alert-danger';
            message.textContent = validationError;
            return;
        }
    
      const user = await register(email, password, confirmPassword, gamerTag, profilePicture)
    
      


    })
  //return the element in case it is needed for further logic
  return element;
};