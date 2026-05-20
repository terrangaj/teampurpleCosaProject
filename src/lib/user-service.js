/*
 Filename:    user-service.js
 Student:     
 Course:      COSA 195 (Systems Project)
 Date:        2026-05-13
 Purpose:     User Login and Register Service
              Contains methods that make various RESTful fetch requests to the /login and /register route on the api server
              translates/adapts the params into a URL query string to the api server
              JSON-SERVER Documentation: https://github.com/typicode/json-server#routes
*/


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