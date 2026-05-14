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

export async function register(email, password, confirmPassword, gamerTag, profilePicture)
{
    // check to see if the email is already taken
    const checkResult = await fetch(`/api/users?email=${encodeURIComponent(email)}`);
    if (!checkResult.ok) { return null }
    const existing = await checkResult.json();
    if (existing.length) { return { emailTaken: true } }

    //TODO
    // Find what the highest ID is and make the new users id be incremented by one off that

    // create the new user and post it to the API
    const result = await fetch('/api/users', {
        method: 'POST',
        body: JSON.stringify({ id, email, password, gamerTag, profilePicture, isAdmin : 0}),
    });
    if (!result.ok) 
        { return null }
    return await result.json();
}