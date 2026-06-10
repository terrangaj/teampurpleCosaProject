/* 
Filename:    fact-service.js 
Student:     Team Purple (teampurple2026) 
Course:      COSA 195 (Systems Project) 
Date:        2026-06-01
Purpose:     Retrieves facts from a given JSON file holding a collection of facts.
*/

/**
 * getFacts function makes GET HTTPRequest to /Facts route on the api
 * allows for paging, sorting and text searches via params object
 * @param params   paging:{page:1,limit:999}, sortOrder:{fields:'id'}, textSearch:''
 * @returns {facts:[]}
 */
export async function getFacts() {
  //join the various query strings into a full URL and fetch - wait for result
  const result = await fetch(`/api/facts`);

  //if result does not have an OK status then return an empty array
  if (!result.ok) {
    return [];
  }

  //parse the JSON from the result into a JS array of Product objects - wait for parsing to complete then return
  const dataFromAPI = await result.json();

  // when using pagingQuery the products are in the "data" attribute, otherwise dataFromAPI is the product array
  return dataFromAPI.data || dataFromAPI;
}

/**
 * This function will fetch an object containing a question which correlates to a related fact id.
 * @param {*} id
 * @returns
 */
export async function getQuestion(id) {
  const result = await fetch(`api/questions?factId=${id}`);

  if (!result.ok) {
    return [];
  }

  const dataFromApi = await result.json();
  return dataFromApi;
}

/**
 * This function will accept an array containing fact objects, choose a random fact, and
 * then query for the correlated question.
 * @param {*} facts
 * @returns
 */
export async function getRandomQuestion(facts) {
  // Get the random fact
  let randQuestion = Math.floor(Math.random() * facts.length);
  const fId = facts[randQuestion].id;

  // Get the correlated question
  const result = await getQuestion(fId);

  return result;
}
