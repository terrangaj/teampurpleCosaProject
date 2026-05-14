/**
 * HomePage Component - Acts like a "Page" and can be used in the router in main.js
 * Render function to inject content into an HTML element
 * @param {*} element - HTML element target container
 * @param {*} params - optional values, objects or functions needed to render on the page
 */
export default function  renderRegisterPage(
  element = document.createElement('div'), /*default - new div element*/
  params = { title: 'Register' } /*default - object with title property*/
) {
  //set the content for the home page
  element.innerHTML = `
    <div>
        <h1><img src="/sp.jpg" class="logo vanilla" alt="Saskpolytech Logo" />
        ${params.title}</h1>
        <label for="gamerTag" class="form-label">Gamer Tag</label>
        <input type="gamerTag" id="gamerTag" class="form-control" >

        <label for="email" class="form-label">Email</label>
        <input type="email" id="email" class="form-control" >

        <div class="input-group">
          <label for="password" class="form-label">Password</label>
          <input type="password" id="password" class="form-control" aria-describedby="passwordHelpBlock">
          <div id="passwordHelpBlock" class="form-text">
            Your password must be at least 10 characters long, contain at least one uppercase letter, and at least one number
          </div>
        </div>

        <label for="confirmPassword" class="form-label">Confirm Password</label>
        <input type="confirmPassword" id="confirmPassword" class="form-control" >

        <input class="btn btn-primary" type="submit" id="submit" value="Register">
    </div>
    `;

  //return the element in case it is needed for further logic
  return element;
};