/**
 * Filename: profile-page.js
 * Student: Alexander Haberstock, Carter Miller (TEAMPURPLE2026)
 * Course: COSA195 (Systems Project)
 * DATE: 2026-05-11
 * Purpose: Allows user to view and interact with the profile page
 */

export default function renderProfilePage (
    element = document.createElement('div'), /*default - new div element*/
    params = { title: 'Profile Page' } /*default - object with title property*/
) {
    element.innerHTML = `
    <div>
        <h1><img src="/sp.jpg" class="logo vanilla" alt="Saskpolytech Logo" />
        ${params.title}</h1>
    </div>
    <div id='profile'>

    </div>
    <div id='score_board'>
        
    </div>
    `;
}
