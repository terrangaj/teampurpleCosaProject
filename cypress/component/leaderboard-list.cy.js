import renderLeaderboardList from "../../src/components/leaderboard-list";
import testLeaderboard from "../fixtures/test-leaderboard.json";
describe('productList component tests ', () => {
    it('displays the products accurately when loaded', () => {

        //render the component by itself in the /support/component-index.html using the fixtures test-products.json
        cy.mount(renderLeaderboardList, {params: {score: testLeaderboard}});

        //NOTE: vanilla JS map function - use the test-products.json to generate the expected html for each list item
        // using innerHTML is overkill for most test unless you are enforcing exacting styles
        const expectedleaderboardHTMLs = testProducts.map((p,i) => `
        ${str}
        <li class="list-group-item d-flex  align-items-center">
            <span class="p-3 m-2 badge bg-${badgeColour[i]} rounded pill">  </span>
            <img src="images/${p.user.avatar}.png" class="p-2 icon-img" />
            <div class="p-2 flex-grow-1 " id="gamerTag">${p.user.gamerTag}</div>
            <span class="p-2 badge bg-primary rounded pill" id="score">${p.score}</span>
        </li>
        `.replace(/\s+/g, ''));

        // get the actual html from the rendered component and compare with expected
        //get all the list items <li> in the list <ol> wait up to 3 seconds for items to render
        cy.get('li', {timeout: 3000})
            .should(($items) => {
                //ensure only 3 list items exist
                expect($items).to.have.length(3);

                //NOTE: JQuery map function - get the innerHTML of each list item (could use innerText for less strict tests)
                const actualLeaderboardHTMLs = $items.map((i, li) => li.innerHTML.replace(/\s+/g, ''))
                    .get(); // .get() returns JS Array instead of JQuery

                //ensure each actual item html to equal the expected html
                expect(actualLeaderboardHTMLs).to.deep.eq(expectedLeaderboardHTMLs);

            });
    })
})