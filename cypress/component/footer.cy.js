import renderFooter from "../../src/components/footer.js";
import testMessages from "../fixtures/test-messages.json";

//Clicking arrows
//Clicking links

const footerElement = document.querySelector(".footer");

describe("Footer component tests", () => {
  it("renders footer with a message", () => {
    cy.mount(renderFooter, { params: { messages: testMessages } });

     cy.get("footer").should("exist");
     cy.get("#message").should("have.text","Visit Saskatchewan Polytechnic’s website!");
     cy.get("a").should("have.attr","href","https://saskpolytech.ca/");
     cy.get("#arrowLeft").should("have.attr","src","/images/Arrow left-circle.png");
     cy.get("#arrowRight").should("have.attr","src","/images/Arrow right-circle.png");
  });

  it("Changes message on button press", () => {
    cy.mount(renderFooter, { params: { messages: testMessages } });
    cy.get("#message").then(($msg) => {
      const originalMessage = $msg.text();
      cy.get("#arrowRight").click();
      cy.get("#message").should(($newMsg) => {
        expect($newMsg.text()).not.to.equal(originalMessage);
      });
    });
  });

  
});
