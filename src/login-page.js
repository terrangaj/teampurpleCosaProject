/**
 * HomePage Component - Acts like a "Page" and can be used in the router in main.js
 * Render function to inject content into an HTML element
 * @param {*} element - HTML element target container
 * @param {*} params - optional values, objects or functions needed to render on the page
 */
export default function renderLoginPage(
element = document.createElement('div'), /*default - new div element*/
params = { title: 'Login' } /*default - object with title property*/
) {
    //set the content for the home page
    element.innerHTML = `
        <div>
            <h1><img src="/sp.jpg" class="logo vanilla" alt="Saskpolytech Logo" />
            ${params.title}</h1>
        </div>

        <form id=login-form>
            <div class="mb-3">
                <label for="email" class="form-label">Email</label>
                <input type="email" class="form-control" id="email" placeholder="Enter your email">
            </div>
            <div class="mb-3">
                <label for="password" class="form-label">Password</label>
                <input type="password" class="form-control" id="password" placeholder="Enter your password">
            </div>
            <input class="btn btn-primary" type="submit" value="Login">
            <div clas"mb-3">
                <a href="/register">Don't have an account? Register</a>
            </div>
        </form>
        `;

    //return the element in case it is needed for further logic
    return element;
};