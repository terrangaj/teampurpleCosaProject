/**
 * Leaderboard Component
 * a reusable component that can be injected many times on the different "Pages"
 */

/**
 * Render function to inject content into an HTML element
 * @param {*} element - css selector of element to inject content
 * @param {*} params - optional values, objects or functions needed to render on the page
 */
export default function renderLeaderboardList(
  element = document.createElement("ol") /*default - new button element*/,
  params = { scores: [] } /* default - object with: Scores empty array */,
) {
  let badgeColour = ["warning", "dark", "danger"];

  //use the built-in JS array function 'reduce' to convert the array of product objects in to an HTML string
  //reduce loops through each item in the products array and outputs an HTML string for each then joins them all in several list items

  if (params.scores.length === 0) {
    element.innerHTML = `<li class=" d-flex  align-items-center"><span><Strong>No Scores Found</Strong></span></li>`;
  } else {
    element.innerHTML = params.scores.reduce(
      (str, p, i) => `
        ${str}
        <li class="border border-1 list-group-item m-1 p-2 d-flex bg-light  align-items-center">
            <span class="p-3 m-2 badge bg-${badgeColour[i]} rounded pill">  </span>
            <img src="images/${p.user.profilePicture}.png" class="p-2 icon-img profile-picture" />
            <div class="p-2 flex-grow-1 fw-bold fs-4 text-dark" id="gamerTag">${p.user.gamerTag}</div>
            <span class="p-2 badge bg-primary rounded pill fs-3" id="score">${p.score}</span>
        </li>
        `,
      "",
    );
  }

  //TODO add code to handle case when there are NO products in the array

  //return the element in case it is needed for further logic
  return element;
}
