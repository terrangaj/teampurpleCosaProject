/**
 * Yahtzee page - Acts like a "Page" and can be used in the router in main.js
 * Render function to inject content into an HTML element
 * @param {*} element - HTML element target container
 * @param {*} params - optional values, objects or functions needed to render on the page
 */
export default function renderYahtzeePage(
  element = document.createElement('div'), /*default - new div element*/
  params = { title: 'Home' } /*default - object with title property*/
) {
  //set the content for the home page
  element.innerHTML = `
    <div class="text-center">
        <h1><img src="/sp.jpg" class="logo vanilla" alt="Saskpolytech Logo" />
        ${params.title}</h1>
    </div>
    <div  class="container">
        <div id="games" class="row align-items-center">
            <div class="col text-center">
                    <a id="yahtzeeBasic" class="btn btn-primary p-5 rounded-5" href="/yahtzeecountbasic">
                        <h2>Basic</h2>
                    </a>
            </div>
            <div class="col text-center">
                <a id="yahtzeeCheat" class="btn btn-primary p-5 rounded-5" href="/yahtzeecountcheat"><h2>Cheat</h2></a>
            </div>
        </div>
    </div>
    `;
  //return the element in case it is needed for further logic
  return element;
};