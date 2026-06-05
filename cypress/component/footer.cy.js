import renderFooter from "../../src/components/footer";
import testMessages from "../fixtures/test-messages.json";
describe("Footer component tests", () => {
    cy.mount(renderFooter,{params: {messages: testMessages}});

    it("renders a message", () => {

        const ExpectedHTML = testMessages.map(p => `
    <footer class="fixed-bottom">
      <div class="container-fluid py-5 bg-primary bg-footer position-relative">
          <div class="pt-2 pb-2 px-4 bg-white rounded-3 position-absolute top-50 start-50 translate-middle">
            <img id="arrowLeft" class="pe-3" src="/images/Arrow left-circle.png" />
              <a id="text" class="text-primary
              link-offset-2 link-offset-3-hover link-underline link-underline-opacity-0 link-underline-opacity-100-hover" 
              href="${link}" target="_blank">
              <strong id="message">${messageText}</strong>
              </a>
            <img id="arrowRight" class="ps-3" src="/images/Arrow right-circle.png" />
          </div>
      </div>
    </footer>
    `)

     cy.get('footer', {timeout: 3000})
            .should(($footer) => {
                

               
                const actualProductHTMLs = $footer.map(footer=> footer.innerHTML)
                    .get(); // .get() returns JS Array instead of JQuery

                //ensure each actual item html to equal the expected html
                expect(actualProductHTMLs).to.deep.eq(expectedProductHTMLs);

            });


    })

})