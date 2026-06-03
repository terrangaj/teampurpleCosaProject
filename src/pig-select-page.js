/**
 * HomePage Component - Acts like a "Page" and can be used in the router in main.js
 * Render function to inject content into an HTML element
 * @param {*} element - HTML element target container
 * @param {*} params - optional values, objects or functions needed to render on the page
 */
export default function renderPigSelectPage(
  element = document.createElement('div'), /*default - new div element*/
  params = { title: 'Home' } /*default - object with title property*/
) {
  //set the content for the home page
  element.innerHTML = `
    <div>
        <h1><img src="/sp.jpg" class="logo vanilla" alt="Saskpolytech Logo" />
        ${params.title}</h1>
    </div>
    <div class="container">
    <div id="games" class="row">
            <div class="col">
                <h2>One Pig</h2>
                <a id="yahtzeeimage" href="/onepig"><img class="img-thumbnail"src="/images/pig.png" /></a>
            </div>
            <div class="col">
                <h2>One Big Pig</h2>
                <a id="crapsimage" href="/onebigpig"><img class="img-thumbnail"src="/images/bigPig.png" /></a>
            </div>
        </div>
    </div>
    `;
  //return the element in case it is needed for further logic
  return element;
};