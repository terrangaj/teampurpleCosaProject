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

    <div id="prevRolls" class="border border-2 border-dark bg-primary: grey fixed-bottom" style="width:350px">
      <h2>Rolls:</h2>
    </div>

    
  `;

  let diceArray = [];
  createDiceRender(element, { numdice: 2 }, diceArray);

  let count = 0;
  const imgElement = document.getElementById("dice1");
  const imgElement2 = document.getElementById("dice2");
  imgElement2.addEventListener("load", () => {
    if (diceArray[0] !== 0) {
      if (document.getElementById("prevRolls").childElementCount === 9) {
        const parentDiv = document.querySelector('div');
        const secondElem = parentDiv.children[1];
        const thirdElem = parentDiv.children[2];
        secondElem.parentNode.removeChild(secondElem);
        thirdElem.remove();
        // for (let i = 0; i < diceArray.length; i++) {
        //   let dice = diceArray[i];
        //   console.log(dice);
        //   document
        //     .getElementById("prevRolls")
        //     .insertAdjacentHTML(
        //       "beforeend",
        //       `<img src="/images/dice${dice}.png" alt="${dice}" style="width:150px"/>`,
        //     );
        // }
      } else {
        let roll = [];
        for (let i = 0; i < diceArray.length; i++) {
          let dice = diceArray[i];
          console.log(dice);
          document
            .getElementById("prevRolls")
            .insertAdjacentHTML(
              "beforeend",
              `<img src="/images/dice${dice}.png" alt="${dice}" style="width:150px"/>`,
            );
        }
      }
    }

    console.log(prevRolls);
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
