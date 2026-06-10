//import Navigo from 'navigo';  //Documentation: https://github.com/krasimir/navigo/blob/master/DOCUMENTATION.md
import renderHomePage from "./home-page.js";
import renderProductPage from "./examples/product-page.js";
import renderYahtzeeCountPage from "./yahtzee-count-cheat-page.js";
import renderYahtzeeCountBasicPage from "./yahtzee-count-basic-page.js";
import renderContactPage from "./examples/counter-page.js";
import renderMemoryPage from "./examples/memory-page.js";
import renderNavBar from "./components/navbar.js";
import renderCrapsPage from "./craps-page.js";
import renderLeaderboardPage from './leaderboard-page.js';
import renderProfilePage from './profile-page.js';
import renderLoginPage from './login-page.js';
import renderRegisterPage from './register-page.js';
import renderYahtzeePage from './yahtzee-page.js';
import renderBigPigPage from './big-pig-page.js';
import renderPigPage from './pig-page.js';
import renderPigSelectPage from "./pig-select-page.js";

import { getFooterMessages } from "./lib/messages-service.js";
import renderFooter from './components/footer.js'

(async () => {/**Start of self calling function */
const appElement = document.querySelector("#app");
const navElement = document.querySelector(".navbar");

renderNavBar(navElement);
// Creat an instance of the Navigo library used to route to different "Pages"
const router = new Navigo("/", { linksSelector: "a" });

// !FOOTER ADDITION
let messages = await getFooterMessages();
const footerElement = document.querySelector('.footer');
renderFooter(footerElement,{messages});

router.notFound(() => {
  // this is like the default case statement in a switch statement
  appElement.innerHTML = `
<div class="bg-warning">
  <h1>NOT FOUND</h1>
  <a href="/">Go back Home</a>
</div>
`;
});

// connect the routes with the appropriate page module - this is like a switch statement
// see documentation at https://github.com/krasimir/navigo/blob/master/DOCUMENTATION.md
router
  .on("/index.html", () => router.navigate("/"))
  .on("/product", (url) =>
    renderProductPage(appElement, {
      title: "Product List",
      pageNum: url.params?.page,
    }),
  )
  .on("/product/page/:pageNum", (url) => {
    console.log(url);
    renderProductPage(appElement, {
      title: "Product List",
      pageNum: url.data.pageNum,
    });
  })
  .on("/counter", (url) =>
    renderContactPage(appElement, { title: "Shared Counter" }),
  )
  .on("/memory", (url) =>
    renderMemoryPage(appElement, { title: "Memory Game" }),
  )
  .on("/craps", (url) => renderCrapsPage(appElement, { title: "Craps" }))
  .on("/leaderboard", (url) =>
    renderLeaderboardPage(appElement, { title: "Global Leaderboard" }),
  )
  .on("/profile", (url) =>
    renderProfilePage(appElement, { title: "User Profile" }),
  )
  .on("/login", (url) => renderLoginPage(appElement, { title: "Login" }))
  .on("/register", (url) =>
    renderRegisterPage(appElement, { title: "Register" }),
  )
  .on("/yahtzeecountcheat", (url) =>
    renderYahtzeeCountPage(appElement, { title: "Yahtzee Count Cheat" }),
  )
  .on("/yahtzeecountbasic", (url) =>
    renderYahtzeeCountBasicPage(appElement, { title: "Yahtzee Count" }),
  )
  .on("/yahtzeecount", (url) =>
    renderYahtzeePage(appElement, { title: "Yahtzee Count" }),
  )
  .on('/onepig', (url) => renderPigPage(appElement, {title: 'One Pig'}))
  .on('/onebigpig', (url) => renderBigPigPage(appElement,{title:'One Big Pig'}))
  .on('/pigselect', (url) => renderPigSelectPage(appElement,{title:'Pig Select'}))
  .on(() => renderHomePage(appElement, { title: "Dice Games" }))
  .resolve(); // execute the JS module to render the page
})();/**END OF SELF CALLING FUNCTION */
