"use strict";

import createDiceRender from "./components/dice-roller.js";
import renderDiceBox from "./components/dice-roller.js";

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

    <div class="position-relative invisible" id="imgDiv">
      <img src="/images/craps-table.png" class="position-absolute z-10 id="imgTable"/>
    </div>

    
  `;

  let diceArray = [];
  //declare products from async fetch sort by title then price both ascending
  createDiceRender(element, { numdice: 2 }, diceArray);

  const imgElement = document.getElementById("dice1");

  const imgElement2 = document.getElementById("dice2");
  imgElement2.addEventListener("load", () => {
    console.log(diceArray);
  });

  element.insertAdjacentHTML(
    "beforeend",
    `
  <button id="btnTable">Rolls Table</button>`,
  );

  document.getElementById("btnTable").onclick = () => {
    document.getElementById("imgDiv").classList.remove("invisible");
  };

  document.getElementById("imgDiv").onclick = () => {
    document.getElementById("imgDiv").classList.add("invisible");
  };

  //call to render the product-list component in the list-group ol element, pass the products to render in the params

  //return the element in case it is needed for further logic
  return element;
}
