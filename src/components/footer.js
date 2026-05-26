import { getFooterMessages } from "../lib/footer-service";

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
 
  element.setAttribute("class", "footer footer-clear bg-primary");
  element.setAttribute("data-bs-theme", "dark");
  //set the content of the footer
  element.innerHTML = `
  <div class="py-5 bg-white extra-space"></div>
  <div class="py-5 bg-white extra-space"></div>
  <footer class="fixed-bottom">
    <div class="container-fluid py-5 bg-primary bg-footer position-relative">
        <div id="textBox" class="pt-2 pb-2 px-4 bg-white rounded-3 position-absolute top-50 start-50 translate-middle">
          <a class="text-primary 
          link-offset-2 link-offset-3-hover link-underline link-underline-opacity-0 link-underline-opacity-100-hover" 
          href="${link}" target="_blank" >
           <strong>${messageText}</strong>
           </a>
        </div>
    </div>
  </footer>
    `;

    setInterval(getMessage, 5000);

    const textBox = document.getElementById("textBox");
    
    function getMessage() {
      const randomNum = Math.floor(Math.random() * messages.length);
      messageText = messages[randomNum].message;
      link = messages[randomNum].link;
      // console.log(messageText);
      // console.log(link);

      textBox.innerHTML = `
          <a class="text-primary 
          link-offset-2 link-offset-3-hover link-underline link-underline-opacity-0 link-underline-opacity-100-hover" 
          href="${link}" target="_blank" >
           <strong>${messageText}</strong>
           </a>
           `;
  }

  //return the element in case it is need for further logic
  return element;
}

  

//  <a class="text-primary" href="/saskpoly">\< Visit SaskPolytech’s website for Information on their programs! \></a>
