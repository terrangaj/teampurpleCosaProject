/**
 * Filename: profile-page.js
 * Student: Alexander Haberstock, Carter Miller (TEAMPURPLE2026)
 * Course: COSA195 (Systems Project)
 * DATE: 2026-05-11
 * Purpose: Allows user to view and interact with the profile page
 */

import renderPersonalLeaderboard from "./components/personal-leaderboard"
import { modifyGamertag } from "./lib/profile-edit-service";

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
        <h2>${user.gamerTag}<img src="images/edit.png" class="btn" data-bs-toggle="modal" data-bs-target="#staticBackdrop"></img></h2>

            <div class="modal fade" id="staticBackdrop" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="staticBackdropLabel">Edit Gamertag</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">

                <label for="gamerTag"><strong>New Gamertag:</strong></label>
                <div><input id="gamerTag" type /></div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    <button id="editGamertag" type="button" class="btn btn-primary">Save</button>
                </div>
                </div>
            </div>
            </div>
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
    `;

    //Loading user scores and rendering them onto the profile page
    const yahtzeeScores = await getPersonal("yahtzee-count-global-scores");
    const crapsScores = await getPersonal("craps-global-scores");

    console.log(yahtzeeScores);

    renderPersonalLeaderboard(document.querySelector('#YahtzeeCountList'), { scores: yahtzeeScores});
    renderPersonalLeaderboard(document.querySelector('#CrapsList'), { scores: crapsScores});


    const editGamertag = document.getElementById("editGamertag");
    const gamertagInput = document.getElementById("gamerTag");

    editGamertag.addEventListener("click", async () => {
        const newTag = gamertagInput.value;
        console.log(newTag);
        console.log(await modifyGamertag(user.name, newTag));
    });

    

    return element;
}
