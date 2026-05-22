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
export default async function uploadCrapsScore(score) {
  const user = JSON.parse(localStorage.getItem("currentUser"));
  if (user === null) {
    return false;
  } else {
    const id = user.id;
    const gamerTag = user.gamerTag;
    const avatar = user.profilePicture;
    const User = {
      id: id,
      gamerTag: gamerTag,
      avatar: avatar,
    };

    let dateAchieved = new Date();
    dateAchieved = dateAchieved.toISOString().split('T')[0];
    const result = await fetch("/api/CrapsGlobalScores", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id,User, score, dateAchieved }),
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
export function uploadYahtzeeCountScore(scoreObject) {
  scoreObject.game = "Yahtzee Count";
  // For now, the scoreObject just gets printed.
  console.log(scoreObject);
  return "Your score has been submitted";
}

function buildScoreObject(score, Game) {
  let userInfo = localStorage.getItem("currentUser");

  let newEntry = {
    statid: 0,
    user: { id: userId, gamerTag: gamerTag, avatar: avatar },
    game: Game,
    score: score,
    dateAchieved: new Date(),
  };
  return newEntry;
}
