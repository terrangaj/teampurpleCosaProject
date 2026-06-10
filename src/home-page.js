/**
 * HomePage Component - Acts like a "Page" and can be used in the router in main.js
 * Render function to inject content into an HTML element
 * @param {*} element - HTML element target container
 * @param {*} params - optional values, objects or functions needed to render on the page
 */
export default function renderHomePage(
  element = document.createElement("div") /*default - new div element*/,
  params = { title: "Home" } /*default - object with title property*/,
) {
  //set the content for the home page
  element.innerHTML = `
    <div class="text-center">
        <h1><img src="/sp.jpg" class="logo vanilla" alt="Saskpolytech Logo" />
        ${params.title}</h1>
    </div>
    <div class="container">
        <div id="games" class="row">
            <div class="col">
                <h2>Craps</h2>
                <a id="crapsimage" href="/craps"><img class="img-thumbnail"src="/images/craps.png" style="height: 333px" /></a>
            </div>
            <div class="col">
                <h2>Pig</h2>
                <a id="pigImage" href="/pigselect"><img class="img-thumbnail"src="/images/pig.png" /></a>
            </div>
            <div class="col">
                <h2>Yahtzee Count</h2>
                <a id="yahtzeeimage" href="/yahtzeecount"><img class="img-thumbnail"src="/images/yahtzee-count.png" style="width: 500px" /></a>
            </div>
        </div>
    </div>
    `; 
  //return the element in case it is needed for further logic
  return element;
}
