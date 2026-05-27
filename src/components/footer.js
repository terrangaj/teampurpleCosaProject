import { getFooterMessages } from "../lib/footer-service";

//CHANGE TIME INTERVAL HERE
let messageInterval = 5000;

/**
 * Footer Component - a reuseable component that can be injected many times on the different "Pages"
 * Render function to inject content into an HTML element
 * @param {*} element - css selector of element to inject content
 * @param {*} params - optional values, objects or functions needed to render on the page
 */
export default async function renderFooter(
  element = document.createElement("footer") /* default new footer element*/,
  params = {} /* default empty object*/,
) {

  //call api fetch to grab messages to cycle through (done only once when footer is rendered)
  let messages = await getFooterMessages();

  let messageText = messages[0].message;
  let link = messages[0].link;
  let messageNum = 0;

  element.setAttribute("class", "footer footer-clear bg-primary");
  element.setAttribute("data-bs-theme", "dark");
  //set the content of the footer
  element.innerHTML = `
  <div class="py-5 bg-white extra-space"></div>
  <div class="py-5 bg-white extra-space"></div>
  <footer class="fixed-bottom">
    <div class="container-fluid py-5 bg-primary bg-footer position-relative">
        <div id="textBox" class="pt-2 pb-2 px-4 bg-white rounded-3 position-absolute top-50 start-50 translate-middle">
          <img id="arrowLeft" class="pe-3" src="/images/Arrow left-circle.png" />
            <a class="text-primary 
            link-offset-2 link-offset-3-hover link-underline link-underline-opacity-0 link-underline-opacity-100-hover" 
            href="${link}" target="_blank">
            <strong>${messageText}</strong>
            </a>
          <img id="arrowRight" class="ps-3" src="/images/Arrow right-circle.png" />
        </div>
    </div>
  </footer>
    `;

    //Footer cycles through random messages every given interval
    let interval = setInterval(getMessage, messageInterval);

    const textBox = document.getElementById("textBox");
    

    /**
     * Get a Randomized message for the footer message
     */
    function getMessage() {
      messageNum = Math.floor(Math.random() * messages.length);
      messageText = messages[messageNum].message;
      link = messages[messageNum].link;

      showMessage();
    }

    function showMessage() {
        textBox.innerHTML = `
          <img id="arrowLeft" class="pe-3" src="/images/Arrow left-circle.png" />
            <a class="text-primary 
            link-offset-2 link-offset-3-hover link-underline link-underline-opacity-0 link-underline-opacity-100-hover" 
            href="${link}" target="_blank">
            <strong>${messageText}</strong>
            </a>
          <img id="arrowRight" class="ps-3" src="/images/Arrow right-circle.png" />
          `;

        console.log(messageNum);
        assignEvent();
    }

      assignEvent();
    
    /**
     * Cycle through messages with arrows
     * @param {0 for left, > 0 for right} direction 
     */
    function nextMessage(direction) {
      if (direction === 0) {
        console.log("Clicked left");
        if (messageNum === 0) {
          messageNum = messages.length - 1;
        } else {
          messageNum = messageNum - 1;
        }
        showMessage();
        pauseInterval();
      } else {
        console.log("Clicked right");
        messageNum = (messageNum + 1) % messages.length;
        showMessage();
        pauseInterval();
      }
      messageText = messages[messageNum].message;
      link = messages[messageNum].link;
      console.log(messageNum);
    }

    function assignEvent() {
      //LEFT ARROW
    document.getElementById("arrowLeft").addEventListener("click", () => {
      nextMessage(0)
    });

    //RIGHT ARROW 
    document.getElementById("arrowRight").addEventListener("click", () => {
      nextMessage(1)
    });
    }

    function pauseInterval() {
      clearInterval(interval);
      setTimeout(5000);
      interval = setInterval(getMessage, messageInterval);
    }



  //return the element in case it is need for further logic
  return element;
}

  
  

//  <a class="text-primary" href="/saskpoly">\< Visit SaskPolytech’s website for Information on their programs! \></a>
