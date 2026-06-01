/**
 * Filename: profile-page.js
 * Student: Alexander Haberstock, Carter Miller (TEAMPURPLE2026)
 * Course: COSA195 (Systems Project)
 * DATE: 2026-05-11
 * Purpose: Allows user to view and interact with the profile page
 */

import renderQuestionBox from "./components/component-funtime";
import renderPersonalLeaderboard from "./components/personal-leaderboard";

import { getUser } from "./lib/user-service";
import { getPersonal } from "./lib/user-service";

/**
 * This function renders the entire profile page for the user
 * @param {*} element
 * @param {*} params
 */
export default async function renderProfilePage(
  element = document.createElement("div") /*default - new div element*/,
  params = { title: "User Profile" } /*default - object with title property*/,
) {
  const user = await getUser();

  element.innerHTML = `
    <div>
        <h1><img src="/sp.jpg" class="logo vanilla" alt="Saskpolytech Logo" />
        ${params.title}</h1>
    </div>

    <div id='profile' class="d-flex justify-content-center align-items-center">
        <img src='images/${user.profilePicture}.png' class="mw-75"/>
        <div class="align-items-left"> 
          <h4 class="text-danger">${user.isAdmin === 1 ? "Administrator Account" : ""}</h4>
          <h2>${user.gamerTag}</h2>
          <h4>${user.email}</h4>
        </div>
    </div>
    <hr width="100%" size="5" color="purple">
    <h3 class="text-center">Personal Best Scores</h3>
    <div id='score_board'>
        <div class="row">
            <div class="col">
                <h4 class="text-center">Yahtzee Count</h4>
                <ol id= "YahtzeeCountList" class = "list-group list-group-numbered"></ol>
            </div>
            <div class="col">
                <h4 class="text-center">Craps</h4>
                <ol id = "CrapsList" class = "list-group list-group-numbered"></ol>
            </div>
        </div>
    </div>
    <button type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#staticBackdrop">
    Launch static backdrop modal
    </button>
    `;

  //Loading user scores and rendering them onto the profile page
  const yahtzeeScores = await getPersonal("yahtzee-count-global-scores");
  const crapsScores = await getPersonal("craps-global-scores");

  console.log(yahtzeeScores);

  renderPersonalLeaderboard(document.querySelector("#YahtzeeCountList"), {
    scores: yahtzeeScores,
  });
  renderPersonalLeaderboard(document.querySelector("#CrapsList"), {
    scores: crapsScores,
  });

  renderQuestionBox(document.querySelector("#profile"), ("Lemon", "Jockey"));

  return element;
}
