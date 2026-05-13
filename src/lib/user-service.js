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
export async function login(params={}){
    // //transform the params.textSearch in a URL query string so that API server does a text search on title and size of product
    // const searchQuery =  params.textSearch?.length ? `title:contains=${params.textSearch}&size:contains=${params.textSearch}` : '';

    // //transform the params.sortOrder in a URL query string so thar API server sorts the items by the fields and direction
    // const sortQuery =  params.sortOrder ? `_sort=${params.sortOrder ?? 'id'}` : '';
    
    // //transform the params.paging in a URL query string so API server returns a subset of items based on the page num and the limit per page
    // const pagingQuery =  params.paging ? `_page=${params.paging.page ?? '1'}&_per_page=${params.paging.limit ??'999'}` : '';

    const email = params.email;
    const password = params.password;

    const result = await fetch(`/api/users`);

    //if result does not have an OK status then return an empty array
    if (!result.ok) { return [] }

    //parse the JSON from the result into a JS array of Product objects - wait for parsing to complete then return
    const dataFromAPI= await result.json();

    //check length
    //return 0th index
    console.log(dataFromAPI);


    // when using pagingQuery the products are in the "data" attribute, otherwise dataFromAPI is the product array
    return dataFromAPI.length ? dataFromAPI[0] : {};
}