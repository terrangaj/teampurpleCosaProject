/**
 * Filename: profile-page.js
 * Student: Alexander Haberstock, Carter Miller (TEAMPURPLE2026)
 * Course: COSA195 (Systems Project)
 * DATE: 2026-05-11
 * Purpose: Allows user to view and interact with the profile page
 */

import renderPersonalLeaderboard from "./components/personal-leaderboard";

import { modifyGamertag } from "./lib/user-service";
import { modifyAvatar } from "./lib/user-service";
import { getUser } from "./lib/user-service";
import { getPersonal } from "./lib/user-service";
import { getLocalUser } from "./lib/user-service";
import { validateGamertag } from "./lib/user-service";
import { loadBannedWords } from "./lib/user-service";
import { containsBannedWord } from "./lib/user-service";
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
    <div class="text-center">
        <h1><img src="/sp.jpg" class="logo vanilla" alt="Saskpolytech Logo" />
        ${params.title}</h1>
    </div>

    <div id='profile' class="d-flex justify-content-center align-items-center">
        <img id="editProfilePic" src="images/edit.png" class="btn" data-bs-toggle="modal" data-bs-target="#avatarBackdrop"></img>
        <img id="profilePic" src='images/${user.profilePicture}.png' class="mw-75"/>
        <div class="align-items-left"> 
        <h4 class="text-danger">${user.isAdmin === 1 ? "Administrator Account" : ""}</h4>
        <h2 id="username">${user.gamerTag}<img id="editUsername" src="images/edit.png" class="btn" data-bs-toggle="modal" data-bs-target="#staticBackdrop"></img></h2>
        <h4>${user.email}</h4>

        <!-- GAMERTAG MODAL -->

            <div class="modal fade" id="staticBackdrop" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="staticBackdropLabel">Edit Profile</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <label for="gamerTag"><strong>New Gamertag:</strong></label>
                    <div id="gamertagBody">
                        <input id="gamerTag"/>
                    </div>
                </div>
                    <div class="modal-footer">
                        <button id="closeGamertagModal" type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                        <button id="editGamertag" type="button" class="btn btn-primary">Save</button>
                    </div>
                </div>
            </div>
            </div>


        <!-- AVATAR MODAL -->
            <div class="modal fade" id="avatarBackdrop" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title" id="staticBackdropLabel">Edit Profile</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body">


                        <label for="avatarChange"><strong>New Avatar:</strong></label>
                        <div class="mb-3">
                            <div class="d-flex gap-2 flex-wrap justify-content-center">
                                <div>
                                <input type="radio" class="btn-check" name="avatarName" id="avatar-bison" value="bison" checked  />
                                <label class="btn btn-outline-primary p-1" for="avatar-bison">
                                    <img id="bison" src="/images/bison.png" alt="Bison" style=width:64px;height:64px;object-fit:contain
                                </label>
                                </div>

                                <div>
                                <input type="radio" class="btn-check" name="avatarName" id="avatar-deer" value="deer" />
                                <label class="btn btn-outline-primary p-1" for="avatar-deer">
                                    <img id="deer" src="/images/deer.png" alt="Deer" style=width:64px;height:64px;object-fit:contain
                                </label>
                                </div>

                                <div>
                                <input type="radio" class="btn-check" name="avatarName" id="avatar-elephant" value="elephant" />
                                <label class="btn btn-outline-primary p-1" for="avatar-elephant">
                                    <img id="elephant" src="/images/elephant.png" alt="Elephant" style=width:64px;height:64px;object-fit:contain
                                </label>
                                </div>

                                <div>
                                <input type="radio" class="btn-check" name="avatarName" id="avatar-monkey" value="monkey" />
                                <label class="btn btn-outline-primary p-1" for="avatar-monkey">
                                    <img id="monkey" src="/images/monkey.png" alt="Monkey" style=width:64px;height:64px;object-fit:contain
                                </label>
                                </div>

                                <div>
                                <input type="radio" class="btn-check" name="avatarName" id="avatar-squirrel" value="squirrel" />
                                <label class="btn btn-outline-primary p-1" for="avatar-squirrel">
                                    <img id="squirrel" src="/images/squirrel.png" alt="Squirrel" style=width:64px;height:64px;object-fit:contain
                                </label>
                                </div>

                                <div>
                                <input type="radio" class="btn-check" name="avatarName" id="avatar-tiger" value="tiger" />
                                <label class="btn btn-outline-primary p-1" for="avatar-tiger">
                                    <img id="tiger" src="/images/tiger.png" alt="Tiger" style=width:64px;height:64px;object-fit:contain
                                </label>
                                </div>
                            </div>
                    </div>


                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                        <button id="avatarEdit" type="button" class="btn btn-primary">Save</button>
                    </div>
                </div>
            </div>
            </div>



        </div>
    </div>
    <hr width="100%" size="5" color="purple">
    <h3 class="text-center">Personal Best Scores</h3>
    <div id='score_board'>
        <div class="row">
            <div class="col">
                <h4 class="text-center">Yahtzee Count</h4>
                <ol id= "YahtzeeCountList" class="list-group list-group-numbered border border-3 border-secondary rounded"></ol>
            </div>
            <div class="col">
                <h4 class="text-center">Craps</h4>
                <ol id = "CrapsList" class="list-group list-group-numbered border border-3 border-secondary rounded"></ol>
            </div>
        </div>

        <br/>
        <br/>

        <div class="row">
            <div class="col">
                <h4 class="text-center">One Pig</h4>
                <ol id= "OnePigList" class="list-group list-group-numbered border border-3 border-secondary rounded"></ol>
            </div>
            <div class="col">
                <h4 class="text-center">One Big Pig</h4>
                <ol id = "OneBigPigList" class="list-group list-group-numbered border border-3 border-secondary rounded"></ol>
            </div>
        </div>
    </div>
    `;

  //Loading user scores and rendering them onto the profile page
    const yahtzeeScores = await getPersonal("yahtzee-count-global-scores");
    const crapsScores = await getPersonal("craps-global-scores");
    const pigScores = await getPersonal("pig-global-scores");
    const bigPigScores = await getPersonal("big-pig-global-scores");

    console.log(yahtzeeScores);

    renderPersonalLeaderboard(document.querySelector("#YahtzeeCountList"), {scores: yahtzeeScores,});
    renderPersonalLeaderboard(document.querySelector("#CrapsList"), {scores: crapsScores,});
    renderPersonalLeaderboard(document.querySelector("#OnePigList"), {scores: pigScores,});
    renderPersonalLeaderboard(document.querySelector("#OneBigPigList"), {scores: bigPigScores,});

    const editGamertag = document.getElementById("editGamertag");
    const gamertagInput = document.getElementById("gamerTag");
    const gamertagBody = document.getElementById("gamertagBody");
    loadBannedWords();


     let validateError = false;
     
   

    /**
     * This onclick listener will take in the old and new gamer tags and update it both in the api
     * and the local storage.
     */
    editGamertag.addEventListener("click", async () => {
        const newTag = gamertagInput.value;
        console.log(newTag);
        
        let validateBoolean = await validateGamertag(newTag);
        let bannedBoolean = await containsBannedWord(newTag);
        

        if(validateBoolean || bannedBoolean)
        {
            console.log(validateError); 
            const validateMsg = document.createElement('div');
            console.log(validateBoolean); 
            console.log(bannedBoolean); 

            //to prevent appending multiple divs
            if (!validateError)
            {
                gamertagBody.appendChild(validateMsg);
                validateMsg.classList.add("invalid-feedback");
                validateMsg.id = "validateMsg"
                gamertagInput.classList.add("form-control");
                gamertagInput.classList.add("is-invalid");
                validateError = true;
                console.log(validateError); //true
            }

            if(validateBoolean)
            {
                validateMsg.innerText = "Please use a unique gamertag";
            }
            
            return;
        }
        await modifyGamertag(user.gamerTag, newTag);
        const localUser = await getLocalUser(user.email);
        localStorage.setItem('currentUser', JSON.stringify(localUser[0]));
        window.location.href = "/profile";
        console.log(localUser);
    });

     const avatarEdit = document.getElementById("avatarEdit");
     

    avatarEdit.addEventListener("click", async () => {
        const profilePicture = document.querySelector("input[name='avatarName']:checked").value;
        await modifyAvatar(user.gamerTag, profilePicture);
        const localUser = await getLocalUser(user.email);
        localStorage.setItem('currentUser', JSON.stringify(localUser[0]));
        window.location.href = "/profile";
    })



    


    
   

    

    return element;
}
