/* 
Filename:    yahtzee-count-page.js 
Student:     Team Purple (teampurple2026) 
Course:      COSA 195 (Systems Project) 
Date:        2026-05-15 
Purpose:     Retrieves and uploads scores to a database
*/

/**
 * This function will receive a score object and make the necessary changes to
 * make it specific to a Yahtzee Count score. This then uploads the score
 * to the database.
 * @param {*} scoreObject
 * @returns
 */
export function uploadYahtzeeCountScore(scoreObject) {
  scoreObject.game = "Yahtzee Count";
  // For now, the scoreObject just gets printed.
  //console.log(scoreObject);
  return "Your score has been submitted";
}

export async function uploadYahtzeeCountScorePost(score) {
  // Retrieve the important user data.
  let userInfo = JSON.parse(localStorage.getItem("currentUser"));
  let userID = userInfo.id;
  let userGamerTag = userInfo.gamerTag;
  let userProfilePicture = userInfo.profilePicture;
  let curDate = new Date();
  let dateAchieved = `${curDate.getFullYear()}-${curDate.getMonth() + 1}-${curDate.getDate()}`;

  const response = await fetch("/api/YahtzeeCountGlobalScores", {
    method: "POST",
    body: JSON.stringify({
      userID,
      userGamerTag,
      userProfilePicture,
      score,
      dateAchieved,
    }),
  });
  if (!response.ok) {
    return "Score submission failed";
  }
  return "Your score has been submitted";
}
