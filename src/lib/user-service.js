/*
Filename: user-service.js
Student: Carter & Alex (teampurple2026)
Date:     2026-05-12
Purpose:  Contains functions to get data concerning user
*/


export async function getUser() {

    //This will change to have code the gets an ID from a storage when they log in
    const userID = "1";

    const searchQuery = `id=${userID}`;

    const result = await fetch(`/api/users?${searchQuery}`);

    //if result does not have an OK status then return an empty array
    if (!result.ok) { return [] }

    //parse the JSON from the result into a JS array of Product objects - wait for parsing to complete then return
    const dataFromAPI = await result.json();

    return dataFromAPI.data || dataFromAPI;
}

export async function getUserScores(game){

    //This will change to the session storage grab
    const userID = "1";

    const searchQuery = `id=${userId}`;


}