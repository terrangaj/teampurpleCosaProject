/*
Filename: user-service.js
Student: Carter & Alex (teampurple2026)
Date:     2026-05-12
Purpose:  Contains functions to get data concerning user and users personal scores

Filename:    user-service.js
 Student:     
 Course:      COSA 195 (Systems Project)
 Date:        2026-05-13
 Purpose:     User Login and Register Service
              Contains methods that make various RESTful fetch requests to the /login and /register route on the api server
              translates/adapts the params into a URL query string to the api server
              JSON-SERVER Documentation: https://github.com/typicode/json-server#routes
*/

let userID;


/**
 * This function grabs the user JSON object in the
 * from the local storage and returns it
 * @returns JSON object
 */
export async function getUser() {

    // "http://localhost:8000/users/{id number}"

    //parse the JSON data
    let data = JSON.parse(localStorage.getItem("currentUser"));

    //sets the global variable to the users ID for use in ther functions
    userID = data.id;

    return data;
}







/**
 * This function clears the local storage and sends them to the 
 * home page
 */
export function logoutUser() {
    localStorage.removeItem('currentUser');
    window.location.href="/";
}


/**
 * This function gets the data from the database
 * @param {*} game 
 * @param {*} params 
 * @returns 
 */
export async function getGlobal(game, params={}){
    //transform the params.textSearch in a URL query string so that API server does a text search on title and size of product
    const searchQuery =  params.textSearch?.length ? `game:contains=${params.textSearch}` : '';

    //transform the params.sortOrder in a URL query string so thar API server sorts the items by the fields and direction
    const sortQuery =  params.sortOrder ? `_sort=${params.sortOrder ?? 'score'}` : '';

    //transform the params.paging in a URL query string so API server returns a subset of items based on the page num and the limit per page
    const pagingQuery =  params.paging ? `_page=${params.paging.page ?? '1'}&_per_page=${params.paging.limit ??'3'}` : '';

    //join the various query strings into a full URL and fetch - wait for result
    const result = await fetch(`/api/${game}?${searchQuery}&${sortQuery}&${pagingQuery}`);

    //if result does not have an OK status then return an empty array
    if (!result.ok) { return [] }

    //parse the JSON from the result into a JS array of Product objects - wait for parsing to complete then return
    const dataFromAPI= await result.json();

    // when using pagingQuery the products are in the "data" attribute, otherwise dataFromAPI is the product array
    return dataFromAPI.data || dataFromAPI
}

/**
 * This function gets the data scores of the game and then filters it
 * based on the userID variable set in the getUser function
 * @param {String} game The name of the game
 * @returns Array of the top 3 personal scores
 */
export async function getPersonal(game) {
    let gameScores;

    //The if statement will be used to determin how a game is sorted by score with ascending or decending
    //TODO add more games to the statement to determine the sort order
    if (game === "craps-global-scores" || game === "big-pig-global-scores" || game === "pig-global-scores") {
        gameScores = await getGlobal( game, {sortOrder: '-score'});
    } else if (game === "yahtzee-count-global-scores") {
        gameScores = await getGlobal( game, {sortOrder: 'score'});
    }

    let personalGame = [];
    for (let personal of gameScores) {
        if (personal.user.id === userID && personalGame.length < 3) {
            personalGame.push(personal);
        }
    }

    return personalGame;
}




/**
 * getLogin function makes GET HTTPRequest to /products route on the api
 * allows for paging, sorting and text searches via params object
 * @param params   paging:{page:1,limit:999}, sortOrder:{fields:'id'}, textSearch:''
 * @returns {Product[]}
 */
export async function login(email, password){
    const result = await fetch(`/api/users?email:eq=${encodeURIComponent(email)}&password:eq=${encodeURIComponent(password)}`);
    if (!result.ok) { return [] }
    return await result.json();
}


export async function getLocalUser(email)
{
    const result = await fetch(`/api/users?email:eq=${encodeURIComponent(email)}`);
    if (!result.ok) { return [] }
    return await result.json();
}

/**
 * Registers the user by checking if the email already exists, and if it doesnt, post the user
 * passed to it from register-page to the api.
 * @param {*} email 
 * @param {*} password 
 * @param {*} confirmPassword 
 * @param {*} gamerTag 
 * @param {*} profilePicture 
 * @returns 
 */
export async function register(email, password, gamerTag, profilePicture)
{
    // check to see if the email is already taken
    const checkResult = await fetch(`/api/users?email=${encodeURIComponent(email)}`);
    if (!checkResult.ok) { return null }
    const existing = await checkResult.json();
    if (existing.length) { return { emailTaken: true } }

    // create the new user and post it to the API (jsonserver assigns id automaticaly)
    const result = await fetch('/api/users', {
        method: 'POST',
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password, gamerTag, profilePicture, isAdmin: 0}),
    });
    if (!result.ok) 
        { return null }
    return await result.json();
}


/**
 * This method will take in two strings. an oldgamertag and the new gamertag that you want to
 * update to. It will send a fetch and then modify the api user gamertag with the new one with a PUT
 * @param {string} oldGamertag 
 * @param {string} newGamertag 
 * @returns 
 */
export async function modifyGamertag(oldGamertag, newGamertag)
{
    console.log(oldGamertag);
    console.log(newGamertag);
   const result =  await fetch(`api/users?gamerTag:contains=${oldGamertag}`); 
   const users = await result.json();
   if(users.length === 0)
   {
        return false;
   }

   const user = users[0];
   user.gamerTag = newGamertag;

   const updateResult =  await fetch(`api/users/${user.id}`,
   {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(user)
    });

    return updateResult.ok;
}

/**
 * This method will take in the oldgamertag and the new avatar to update the user api to.
 * It will preform a fetch and a modify with PUT
 * @param {String} gamertag 
 * @param {String} avatar 
 * @returns 
 */
export async function modifyAvatar(gamertag, avatar)
{
    console.log(gamertag);
    console.log(avatar);
   const result =  await fetch(`api/users?gamerTag:contains=${gamertag}`); 
   const users = await result.json();
   if(users.length === 0)
   {
        return false;
   }

   const user = users[0];
   user.profilePicture = avatar;

   const updateResult =  await fetch(`api/users/${user.id}`,
   {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(user)
    });

    return updateResult.ok;
}


export async function validateGamertag(newGamertag)
{
    const result = await fetch(`/api/users`);
    const users = await result.json();

    return users.some(users => users.gamerTag.toLowerCase() == newGamertag.toLowerCase());

}




let bannedWords = [];

export async function loadBannedWords()
{
    const response = await fetch("./BannedWords.txt");
    const text = await response.text();

    bannedWords = text.split("\n").map(word => word.trim()).filter(word => word.length > 0);
}


export async function containsBannedWord(gamerTag)
{
    gamerTag = gamerTag.toLowerCase();

    for (const word of bannedWords)
    {
        
        if(gamerTag.includes(word.toLowerCase()))
        {
            return true;
        }
    }
    return false;
}


