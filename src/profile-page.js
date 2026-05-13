/**
 * Filename: profile-page.js
 * Student: Alexander Haberstock, Carter Miller (TEAMPURPLE2026)
 * Course: COSA195 (Systems Project)
 * DATE: 2026-05-11
 * Purpose: Allows user to view and interact with the profile page
 */

import { getUser } from "./lib/user-service";

export default async function renderProfilePage(
  element = document.createElement("div") /*default - new div element*/,
  params = { title: "Profile Page" } /*default - object with title property*/,
) {
  const user = await getUser();

  console.log(user);

  let data = user[0];

  element.innerHTML = `
    <div>
        <h1><img src="/sp.jpg" class="logo vanilla" alt="Saskpolytech Logo" />
        ${params.title}</h1>
    </div>

    <div id='profile' class="d-flex justify-content-center align-items-center">
        <img src='images/${data.profilePicture}.png' class="mw-75"/>
        <div class="align-items-left"> 
          <h4 class="text-danger">${data.isAdmin === 1 ? "Administrator Account" : ""}</h4>
          <h2>${data.gamerTag}</h2>
          <h4>${data.email}</h4>
        </div>
    </div>

    <div id='score_board'>
        
    </div>
    `;
}
