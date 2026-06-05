/*
    Filename:    skill-testing-question.cy.js
    Student:     Damien Mula, Carter Miller
    Course:      COSA 195 (Systems Project)
    Date:        2026-06-05
    Purpose:     Test the skill testing question component
*/
import renderSkillTestingQuestion, {
  showSkillTestingQuestion,
} from "../../src/components/skill-testing-question";
describe("skill testing question component tests", () => {
  it("By default is hidden", () => {
    cy.mount(renderSkillTestingQuestion);

    cy.get("#skillTestingQuestion").should("not.have.css", "display", "block");
  });
  it("Is able to be shown", () => {
    cy.mount(renderSkillTestingQuestion);
    setTimeout(() => {showSkillTestingQuestion(document.getElementById("skillTestingQuestion"))},500 )
    cy.get("#skillTestingQuestion").should("exist");
  });
  // it("Correct answer returns 1", () => {});
  // it("Incorrect answer returns 0", () => {});
  // it("Clicking submit with no answer selected results in nothing returning/changing", () => {});
});
