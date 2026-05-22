
export default function renderHelpPage(
element = document.createElement('div'), /*default - new div element*/
params = { title: 'Help' } /*default - object with title property*/
) {
    //set the content for the home page
    element.innerHTML = `
    <div class=container mt-4" style="max-width:1420px">
        <div>
            <h1 class=mt-3><img src="/sp.jpg" class="img-thumbnail" alt="Saskpolytech Logo" />
            ${params.title}</h1>
        </div>

        <div>
            <h1 class=mt-3>Logging In</h1>
            <p>A user with an existing account can login to their account by clicking on the “Login” link in the top-right corner of the page.</p>
            <p>Enter the email associated with a users existing account.</br>
            Enter the password associated with the existing account.</br>
            The password characters can be toggled to be visible by clicking on the eye icon on the right end of the input box.
    `;

    return element;
};
