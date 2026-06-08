import { getFooterMessages } from "../lib/messages-service";

/**
 * TODO: Validation for gamertag
 * TODO: Update UML and SEQ diagrams
 * TODO: Create component and e2e testing
 * TODO: Fix getPersonal(): Change to API search query
 */

//CHANGE TIME INTERVAL HERE
let messageInterval = 10000;

/**
 * Footer Component - a reuseable component that can be injected many times on the different "Pages"
 * Render function to inject content into an HTML element
 * @param {*} element - css selector of element to inject content
 * @param {*} params - optional values, objects or functions needed to render on the page
 *
 *
 * Bootstrap Reference: https://getbootstrap.com/docs/5.0/examples/sticky-footer/
 */

export default function renderFooter(
  element = document.createElement("footer") /* default new footer element*/,

  params = {
    messages: [
      {
        category: "CST",
        message:
          "The CST program is offered at the SaskPolytech Regina campus – check it out!",
        link: "https://saskpolytech.ca/about/campuses/regina-campus.aspx",
        id: "C-xpqhM5O0A",
      },
    ],
  } /* default empty object*/,
) {
  //call api fetch to grab messages to cycle through (done only once when footer is rendered)

  //TODO: do not call the fetch on the component, call it on the app.js

  let messageNum = 0;
  let messageText = params.messages[messageNum].message;
  let link = params.messages[messageNum].link;

  element.setAttribute("class", "footer footer-clear bg-primary");
  element.setAttribute("data-bs-theme", "dark");

  //set the content of the footer

  element.innerHTML = `
    <div class="py-5 bg-white extra-space"></div>
    <div class="py-5 bg-white extra-space"></div>
    <footer class="fixed-bottom">
      <div class="container-fluid py-5 bg-primary bg-footer position-relative">
          <div class="pt-2 pb-2 px-4 bg-white rounded-3 position-absolute top-50 start-50 translate-middle">
            <img id="arrowLeft" class="pe-3" src="/images/Arrow left-circle.png" />
              <a id="text" class="text-primary
              link-offset-2 link-offset-3-hover link-underline link-underline-opacity-0 link-underline-opacity-100-hover" 
              href="${link}" target="_blank">
              <strong id="message">${messageText}</strong>
              </a>
            <img id="arrowRight" class="ps-3" src="/images/Arrow right-circle.png" />
          </div>
      </div>
    </footer>
    `;

  //Footer cycles through random messages every given interval
  let interval = setInterval(getMessage, messageInterval);

  //Textbox to be updated every cycling
  const text = element.querySelector("#text");
  const msg = element.querySelector("#message");

  //Assign event listener
  assignEvent();

  /**

     * Get a Randomized message for the footer message and 
     * update the textbox
     */

  function getMessage() {
    messageNum = Math.floor(Math.random() * messages.length);
    messageText = params.messages[messageNum].message;
    link = params.messages[messageNum].link;
    showMessage();
  }

  /**
   * Update the footer textbox with the footer message
   * Reassigns the event listeners on the arrow images
   */

  function showMessage() {
    text.href = link;
    msg.innerText = messageText;
  }

  /**
   * Cycle through messages with arrows
   * @param {int: 0 for left, > 0 for right} direction
   */

  function nextMessage(direction) {
    if (direction === 0) {
      // console.log("Clicked left");
      if (messageNum === 0) {
        messageNum = params.messages.length - 1;
      } else {
        messageNum = messageNum - 1;
      }
    } else {
      // console.log("Clicked right");
      messageNum = (messageNum + 1) % params.messages.length;
    }
    messageText = params.messages[messageNum].message;
    link = params.messages[messageNum].link;
    showMessage();
    pauseInterval();
  }

  /**
   * Assigns event listeners to the arrow image elements
   * Event listeners have to be reassigned every time textbox is updated
   */

  function assignEvent() {
    //LEFT ARROW
    element.querySelector("#arrowLeft").addEventListener("click", () => {
      nextMessage(0);
    });
    //RIGHT ARROW
    element.querySelector("#arrowRight").addEventListener("click", () => {
      nextMessage(1);
    });
  }

  /**
   * Restarts the time interval for automatic message cycling
   * For every time a message is cycled manually
   */

  function pauseInterval() {
    clearInterval(interval);

    setTimeout(messageInterval);

    interval = setInterval(getMessage, messageInterval);
  }

  //return the element in case it is need for further logic

  return element;
}
