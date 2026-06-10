/*
    Filename:    skill-testing-question.cy.js
    Student:     Damien Mula, Carter Miller
    Course:      COSA 195 (Systems Project)
    Date:        2026-06-05
    Purpose:     Test the skill testing question component
*/
import {
  renderSkillTestingQuestion,
  showSkillTestingQuestion,
} from "../../src/components/skill-testing-question";

describe("skill testing question component tests", () => {
  it("By default is hidden", () => {
    cy.mount(renderSkillTestingQuestion);

    cy.get("#skillTestingQuestion").should("have.css", "display", "none");
  });
  // it("Is able to be shown", () => {
  //   cy.mount(renderSkillTestingQuestion);
  //   setTimeout(() => {showSkillTestingQuestion(document.getElementById("skillTestingQuestion"))},500 )
  //   cy.get("#skillTestingQuestion").should("exist");
  // });
  it("Correct answer returns 1", () => {
    cy.mount(renderSkillTestingQuestion);
    setTimeout(() => {
      showSkillTestingQuestion(document.getElementById("skillTestingQuestion"));
    }, 500);
    cy.get("label[for='btnradio3']").click();
    cy.get("#submitAnswer").click();
    cy.get("label[for='btnradio3']").should("have.class", "btn-success");
    cy.wait(250);
    cy.get("#closeQuestion").click();
  });
  it("Incorrect answer returns 0", () => {
    cy.mount(renderSkillTestingQuestion);
    setTimeout(() => {
      showSkillTestingQuestion(document.getElementById("skillTestingQuestion"));
    }, 500);
    cy.get("label[for='btnradio2']").click();
    cy.get("#submitAnswer").click();
    cy.get("label[for='btnradio2']").should("have.class", "btn-danger");
    cy.get("label[for='btnradio3']").should("have.class", "btn-success");
    cy.wait(250);
    cy.get("#closeQuestion").click();
  });
  it("Clicking submit with no answer selected results in nothing returning/changing", () => {
    cy.mount(renderSkillTestingQuestion);
    setTimeout(() => {
      showSkillTestingQuestion(document.getElementById("skillTestingQuestion"));
    }, 500);
    cy.get("#submitAnswer").click().should("not.have.attr", "hidden");
  });

  // it("Correct answer returns 1", () => {});
  // it("Incorrect answer returns 0", () => {});
  // it("Clicking submit with no answer selected results in nothing returning/changing", () => {});
});
