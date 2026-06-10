/*
 Filename:    product-service.js
 Student:     
 Course:      COSA 195 (Systems Project)
 Date:        2026-05-01
 Purpose:     Products Service
              Contains methods that make various RESTful fetch requests to the /products route on the api server
              translates/adapts the params into a URL query string to the api server
*/

import {formatDate, formatFloat} from "./formatter.js";

/**
 * getProducts function makes GET HTTPRequest to /products route on the api
 * allows for paging, sorting and text searches via params object
 * @param params   paging:{page:1,limit:999}, sortOrder:{fields:'id'}, textSearch:''
 * @returns {score[]}
 */
export async function getGlobalThree(game, params = {}) {
  //transform the params.textSearch in a URL query string so that API server does a text search on title and size of product
  const searchQuery = params.textSearch?.length
    ? `game:contains=${params.textSearch}`
    : "";

  //transform the params.sortOrder in a URL query string so thar API server sorts the items by the fields and direction
  const sortQuery = params.sortOrder
    ? `_sort=${params.sortOrder ?? "score"}`
    : "";

  //transform the params.paging in a URL query string so API server returns a subset of items based on the page num and the limit per page
  const pagingQuery = params.paging
    ? `_page=${params.paging.page ?? "1"}&_per_page=${params.paging.limit ?? "3"}`
    : "";

  //join the various query strings into a full URL and fetch - wait for result
  const result = await fetch(
    `/api/${game}?${searchQuery}&${sortQuery}&${pagingQuery}`,
  );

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
 * This function will receive a score object and make the necessary changes to
 * make it specific to a Yahtzee Count score. This then uploads the score
 * to the database.
 * @param {*} scoreObject
 * @returns
 */
export async function uploadCrapsScore(score) {
  const User = JSON.parse(localStorage.getItem("currentUser"));
  if (User === null) {
    return false;
  } else {
    const id = User.id;
    const gamerTag = User.gamerTag;
    const profilePicture = User.profilePicture;
    const user = {
      id: id,
      gamerTag: gamerTag,
      profilePicture: profilePicture,
    };

    let dateAchieved = new Date();
    dateAchieved = formatDate();
    const result = await fetch("/api/craps-global-scores", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id, user, score, dateAchieved }),
    });
    if (!result.ok) {
      return false;
    }
    return true;
  }
}


/**
 * This function will receive a score object and make the necessary changes to
 * make it specific to a Yahtzee Count score. This then uploads the score
 * to the database.
 * @param {*} scoreObject
 * @returns
 */
export async function uploadPigScore(score) {
  const User = JSON.parse(localStorage.getItem("currentUser"));
  if (User === null) {
    return false;
  } else {
    const id = User.id;
    const gamerTag = User.gamerTag;
    const profilePicture = User.profilePicture;
    const user = {
      gamerTag: gamerTag,
      profilePicture: profilePicture,
      id: id,
    };
    let dateAchieved = formatDate();
    const result = await fetch("/api/pig-global-scores", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id, user, score, dateAchieved }),
    });
    if (!result.ok) {
      return false;
    }
    return true;
  }
}


/**
 * This function will receive a score object and make the necessary changes to
 * make it specific to a Yahtzee Count score. This then uploads the score
 * to the database.
 * @param {*} scoreObject
 * @returns
 */
export async function uploadBigPigScore(score) {
  const User = JSON.parse(localStorage.getItem("currentUser"));
  if (User === null) {
    return false;
  } else {
    const id = User.id;
    const gamerTag = User.gamerTag;
    const profilePicture = User.profilePicture;
    const user = {
      id: id,
      gamerTag: gamerTag,
      profilePicture: profilePicture,
    };

    let dateAchieved = formatDate();
    const result = await fetch("/api/big-pig-global-scores", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id, user, score, dateAchieved }),
    });
    if (!result.ok) {
      return false;
    }
    return true;
  }
}

/**
 * This function will receive a score object and make the necessary changes to
 * make it specific to a Yahtzee Count score. This then uploads the score
 * to the database.
 * @param {*} scoreObject
 * @returns
 */
export async function uploadYahtzeeCountScore(score) {
  const User = JSON.parse(localStorage.getItem("currentUser"));

  if (User === null) {
    return false;
  } else {
    const id = User.id;
    const gamerTag = User.gamerTag;
    const profilePicture = User.profilePicture;
    const user = {
      id: id,
      gamerTag: gamerTag,
      profilePicture: profilePicture,
    };

    let dateAchieved = new Date();
    dateAchieved = dateAchieved.toISOString().split("T")[0];
    const result = await fetch("/api/yahtzee-count-global-scores", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id, user, score, dateAchieved }),
    });
    if (!result.ok) {
      return false;
    }
    return true;
  }
}

