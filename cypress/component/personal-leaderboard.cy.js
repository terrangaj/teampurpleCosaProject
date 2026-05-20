/*
    Filename:    yahtzee-score-chart.cy.js
    Student:     
    Course:      COSA 195 (Systems Project)
    Date:        2026-05-15
    Purpose:     Test personal leaderboard scores
*/

import renderPersonalLeaderboard from "../../src/components/personal-leaderboard";

describe("personalLeaderboardList component test", () => {
  it("Displays the personal scores properly when loaded", () => {
    const fakeScore = [
      {
        statId: 2,
        user: { id: "asdf", gamerTag: "full_house_fred", avatar: "img_file" },
        game: "YahtzeeCount",
        score: 480,
        dateAchieved: "2026-05-09",
      },
      {
        statId: 4,
        user: { id: "asdf", gamerTag: "four_kind_king", avatar: "img_file" },
        game: "YahtzeeCount",
        score: 560,
        dateAchieved: "2026-05-03",
      },
      {
        statId: 5,
        user: {
          id: "asdf",
          gamerTag: "two_pair_tommy",
          avatar: "public/images/elephant 1.png",
        },
        game: "YahtzeeCount",
        score: 155,
        dateAchieved: "2026-04-30",
      },
    ];

    cy.mount(
      renderPersonalLeaderboard, {scores: fakeScore});

    const expectedLeaderboardHTMLs = fakeScore.map(
      (p) => `
        <li class="list-group-item d-flex  align-items-center">
            <div class="p-2 flex-grow-1 text-center">${p.dateAchieved}</div>
            <span class = "p-2 badge bg-primary rounded pill">${p.score}</span>
        </li>
        `,
    );

    cy.get("ol", { timeout: 3000 }).should(($items) => {
      expect($items).to.have.length(1);

      const actualLeaderboardHTMLs = $items.map((i, li) => li.innerHTML).get();

      expect(actualLeaderboardHTMLs).to.deep.eq(expectedLeaderboardHTMLs);
    });
  });
});
