/* 
Filename:    skill-testing-question.js 
Student:     Team Purple (teampurple2026) 
Course:      COSA 195 (Systems Project) 
Date:        2026-06-01
Purpose:     Displays a random question from the provided facts JSON file and forces the user to answer a question before score submission
*/

let facts;
let correct;

export default function renderSkillTestingQuestion(
  element = document.createElement("div") /*default - new div element*/,
  params = {
    facts: {
      category: "Test",
      facts: [
        {
          fact: "This is an average lengthed question",
          questions: [
            {
              question: "How long is an average lengthed question?",
              answers: ["One", "Three", "Four", "Six"],
              correctAnswer: 2,
            },
            {
              question: "My question has four answers, what is it?",
              answers: ["Average", "Long", "Short"],
              correctAnswer: 0,
            },
          ],
        },
      ],
    },
  },
  /* default - object with: facts object */
) {
  facts = params.facts;

  //   element.innerHTML = `<div class="modal fade" id="staticBackdrop" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
  //   <div class="modal-dialog-centered">
  //     <div class="modal-content">
  //       <div class="modal-header">
  //         <h1 class="modal-title fs-5" id="staticBackdropLabel">Skill Testing Question</h1>
  //       </div>
  //       <div class="modal-body">
  //         Testing for stupid cartetr
  //       </div>
  //       <div class="modal-footer">
  //         <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
  //         <button type="button" class="btn btn-primary">Understood</button>
  //       </div>
  //     </div>
  //   </div>
  // </div>`;

  element.setAttribute("class", "modal fade");
  element.setAttribute("data-bs-backdrop", "static");
  element.setAttribute("id", "skillTestingQuestion");
  element.setAttribute("data-bs-keyboard", "false");

  element.innerHTML = `    
    <div class="modal-dialog">
    <div class="modal-content">
      
      <div class="modal-body container">
        <div class="row">
          <h4 id="questionTitle">You shouldn't be seeing this text!</h4>
        </div>
        <div class="row">
          <div class="btn-group-vertical row-gap-2" role="group" aria-label="Radio toggle button group" id="skillTestingBtnGroup">
          </div>
        </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-primary rounded-3" id="submitAnswer">Submit</button>
        <button type="button" class="btn btn-primary rounded-3" data-bs-dismiss="modal" hidden>Continue</button>
      </div>
    </div>
  </div>
    `;

  //return the element in case it is needed for further logic
  return element;
}

export function showSkillTestingQuestion(element) {
  let stqModal = new bootstrap.Modal("#" + element.getAttribute("id"));
  let randomFact = Math.floor(Math.random() * facts.length);
  let questions = facts[randomFact].questions;

  // Setup the modal first
  let randomQuestion = Math.floor(Math.random() * questions.length);
  let question = questions[randomQuestion];
  let correctAnswer = question.correctAnswer;

  // Setup the title
  document.getElementById("questionTitle").innerText = question.question;

  // Setup the options
  let btnGroup = document.getElementById("skillTestingBtnGroup");

  for (let i = 0; i < question.answers.length; i++) {
    btnGroup.innerHTML += `
            <input type="radio" class="btn-check" name="btnAnswer" id="btnradio${i + 1}" autocomplete="off">
            <label class="btn btn-primary rounded-3 text-start" for="btnradio${i + 1}">${i + 1}. ${question.answers[i]}</label>`;
  }

  // Answer submission
  document.getElementById("submitAnswer").addEventListener("click", () => {
    let checkedButton = document.querySelectorAll(
      'input[name="btnAnswer"]:checked',
    );
    if (checkedButton !== null) {
      console.log("test");
    }
  });

  // Display the modal
  stqModal.show();
}
