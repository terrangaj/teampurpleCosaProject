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
export async function getFactsByCategory(category) {
  //transform the params.textSearch in a URL query string so that API server does a text search on title and size of product
  const searchQuery = category.length ? `category:contains=${category}` : "";

  //join the various query strings into a full URL and fetch - wait for result
  const result = await fetch(`json/facts.json?category=${searchQuery}`);

  //if result does not have an OK status then return an empty array
  if (!result.ok) {
    return [];
  }

  //parse the JSON from the result into a JS array of Product objects - wait for parsing to complete then return
  const dataFromAPI = await result.json();

  // when using pagingQuery the products are in the "data" attribute, otherwise dataFromAPI is the product array
  return dataFromAPI.data || dataFromAPI;
}
