import renderLeaderboardList from "../../src/components/leaderboard-list";
import testLeaderboard from "../fixtures/test-leaderboard.json";

describe('leaderboardList component tests ', () => {
    it('displays the leaderboard accurately when loaded', () => {
          let badgeColour = ["warning", "dark", "danger"];
        //render the component by itself in the /support/component-index.html using the fixtures test-products.json
        cy.mount(renderLeaderboardList, {params: {scores: testLeaderboard}});

        //NOTE: vanilla JS map function - use the test-products.json to generate the expected html for each list item
        // using innerHTML is overkill for most test unless you are enforcing exacting styles
      
        const expectedleaderboardHTMLs = testLeaderboard.map((p, i) => `
        
            <span class="p-3 m-2 badge bg-${badgeColour[i]} rounded pill">  </span>
            <img src="images/${p.user.profilePicture}.png" class="p-2 icon-img profile-picture" >
            <div class="p-2 flex-grow-1 fw-bold fs-4 text-dark" id="gamerTag">${p.user.gamerTag}</div>
            <span class="p-2 badge bg-primary rounded pill fs-3" id="score">${p.score}</span>
        
        `.replace(/\s+/g, '',""));

        // get the actual html from the rendered component and compare with expected
        //get all the list items <li> in the list <ol> wait up to 3 seconds for items to render
        cy.get('li', {timeout: 3000})
            .should(($items) => {
                //ensure only 3 list items exist
                expect($items).to.have.length(3);

                //NOTE: JQuery map function - get the innerHTML of each list item (could use innerText for less strict tests)
                const actualLeaderboardHTMLs = $items.map((i,li) => li.innerHTML.replace(/\s+/g, ''))
                    .get(); // .get() returns JS Array instead of JQuery

                //ensure each actual item html to equal the expected html
                expect(actualLeaderboardHTMLs).to.deep.eq(expectedleaderboardHTMLs);

            });
    })
})