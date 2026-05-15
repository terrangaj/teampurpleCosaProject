/**
 * Filename: profile-page.js
 * Student: Alexander Haberstock, Carter Miller (TEAMPURPLE2026)
 * Course: COSA195 (Systems Project)
 * DATE: 2026-05-11
 * Purpose: Allows user to view and interact with the profile page
 */

import renderPersonalLbList from "./components/personal-leaderboard"

import { getUser } from "./lib/user-service";
import { getPersonalThree } from "./lib/user-service";
import { logoutUser } from "./lib/user-service";


export default async function renderProfilePage(
  element = document.createElement("div") /*default - new div element*/,
  params = { title: "Profile Page" } /*default - object with title property*/,
) {
  const user = await getUser();

  const yahtzeeScores = await getPersonalThree("YahtzeeCountGlobalScores");
  const crapsScores = await getPersonalThree("CrapsGlobalScores");

  console.log(user);
  console.log(yahtzeeScores);
  console.log(crapsScores);

  element.innerHTML = `
    <div>
        <h1><img src="/sp.jpg" class="logo vanilla" alt="Saskpolytech Logo" />
        ${params.title}</h1>

        <button id="btnLogout" type="button" class="btn btn-secondary">Logout</Button>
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
    <div id='score_board'>
        <div class="row">
            <div class="col">
                <h4 class="text-center">Yahtzee Count Scores</h4>
                <ol id= "YahtzeeCountList" class = "list-group list-group-numbered"></ol>
            </div>
            <div class="col">
                <h4 class="text-center">Craps Scores</h4>
                <ol id = "CrapsList" class = "list-group list-group-numbered"></ol>
            </div>
        </div>
    </div>
    `;

    renderPersonalLbList(document.querySelector('#YahtzeeCountList'), { scores: yahtzeeScores});
    renderPersonalLbList(document.querySelector('#CrapsList'), { scores: crapsScores});

    document.getElementById("btnLogout").addEventListener("click", logoutUser);
}
