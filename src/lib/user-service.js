/*
Filename: user-service.js
Student: Carter & Alex (teampurple2026)
Date:     2026-05-12
Purpose:  Contains functions to get data concerning user and users personal scores
*/

let userID = "";

/**
 * This function grabs the user JSON object in the
 * from the local storage and returns it
 * @returns JSON object
 */
export async function getUser() {

    // below is just a test of grabbing an object from local storage
    let user = {
        "id": "asdf",
        "email": "example@gmail.com",
        "password": "****",
        "gamerTag": "John Doe",
        "profilePicture": "deer",
        "isAdmin": 1
    }
    localStorage.setItem("currentUser", JSON.stringify(user));
    //----------------------------------------------------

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
 * @returns Array of the top 5 personal scores
 */
export async function getPersonal(game) {
    let gameScores;

    //The if statement will be used to determin how a game is sorted by score with ascending or decending
    //TODO add more games to the statement to determine the sort order
    if (game === "YahtzeeCountGlobalScores" || game === "CrapsGlobalScores") {
        gameScores = await getGlobal( game, {sortOrder: '-score'});
    }

    let personalGame = [];
    for (let personal of gameScores) {
        if (personal.user.id === userID && personalGame.length < 5) {
            personalGame.push(personal);
        }
    }

    return personalGame;
}
