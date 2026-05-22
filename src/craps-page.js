"use strict";

import createDiceRender from "./components/dice-roller.js";
import renderDiceBox from "./components/dice-roller.js";
import uploadCrapsScore from "./lib/score-service.js";

export default async function renderCrapsPage(
  element = document.createElement("div") /*default - new div element*/,
  params = { title: "Craps", pageNum: 6 } /*default*/,
) {
  // set the content of the element
  element.innerHTML = `
    <div>
        <h1><img src="/sp.jpg" class="logo vanilla" alt="Saskpolytech logo" />${params.title}</h1>
        <div></div>
    </div>
  `;

  let diceArray = [];
  //declare products from async fetch sort by title then price both ascending
  createDiceRender(element, { numdice: 5 }, diceArray);
  console.log(diceArray);

  const imgElement = document.getElementById("1");

  const imgElement2 = document.getElementById("2");
  imgElement2.addEventListener("load", () => {
    console.log("New image has finished loading:", imgElement2.src);
    console.log(diceArray);
  });
  imgElement.addEventListener("load", () => {
    console.log("New image has finished loading:", imgElement.src);
  });

  //call to render the product-list component in the list-group ol element, pass the products to render in the params

  //return the element in case it is needed for further logic
  return element;
}
