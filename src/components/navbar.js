import { logoutUser } from "../lib/user-service";

/**
 * NavBar Component - a reuseable component that can be injected many times on the different "Pages"
 * Render function to inject content into an HTML element
 * @param {*} element - css selector of element to inject content
 * @param {*} params - optional values, objects or functions needed to render on the page
 */
export default function renderNavBar(
  element = document.createElement("nav") /* default new nav element*/,
  params = {} /* default empty object*/,
) {

    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    element.setAttribute("class", "navbar navbar-expand-lg bg-primary");
    element.setAttribute("data-bs-theme", "dark");
  //set the content of the nav bar
    element.innerHTML = `
    <div class="container-fluid">
        <a class="navbar-brand" href="/">
            <img src="/favicon.jpg" class="logo vanilla" alt="Saskpolytech logo" />
            Dice Games
        </a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navContent">
            <span class="navbar-toggler-icon"></span>   
        </button>
        <div class="collapse navbar-collapse" id="navContent">
            <ul class="navbar-nav">
                <li class="nav-item">
                    <a class="nav-link" href="/">Home</a>
                </li>
                <li class="nav-item dropdown">
                    <a class="nav-link dropdown-toggle" role="button" data-bs-toggle="dropdown" aria-expanded="false">Games</a>
                    <ul class="dropdown-menu">
                        <li><a class="dropdown-item" href="/craps">Craps Game</a></li>
                        <li><a class="dropdown-item" href="/onepig">One Pig</a></li>
                        <li><a class="dropdown-item" href="/onebigpig">One Big Pig</a></li>
                        <li><a class="dropdown-item" href="/yahtzeecountcheat">Yahtzee Count</a></li>
                    </ul>
                </li>
                <li class="nav-item">
                    <a class="nav-link" href="/leaderboard">Leaderboard</a>
                </li>
            </ul>
                    
            <ul class="navbar-nav ms-auto">
                ${currentUser ? `
                <li class="nav-item d-flex align-items-center gap-2 px-2">
                    <span id="gamerTagLabel" class="navbar-text">${currentUser.gamerTag}</span>
                    <a href="/profile"><img id="profileButton" src="/images/${currentUser.profilePicture}.png" alt="${currentUser.gamerTag}" style="width:64px;height:64px;object-fit:contain;border-radius:50%" /></a>
                    <button id="btnLogout" type="button" class="btn btn-danger">Logout</Button>
                </li>
                ` : `
                <li class="nav-item">
                    <a class="nav-link" href="/login">Log In</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link" href="/register">Register</a>
                </li>
                    `}
            </ul>
        </li>
    </ul>

        </div>
    </div>
    `;

    //Checks if the logout button exists and adds function if it does
    var logout = document.getElementById("btnLogout");
    if (logout !== null) {
        document.getElementById("btnLogout").addEventListener("click", logoutUser);
    }
    

  //return the element in case it is need for further logic
  return element;
}


