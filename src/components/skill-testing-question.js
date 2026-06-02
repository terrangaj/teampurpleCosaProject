/* 
Filename:    skill-testing-question.js 
Student:     Team Purple (teampurple2026) 
Course:      COSA 195 (Systems Project) 
Date:        2026-06-01
Purpose:     Displays a random question from the provided facts JSON file and forces the user to answer a question before score submission
*/

let facts;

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
  element.setAttribute("id", "staticBackdrop");
  element.setAttribute("data-bs-keyboard", "false");

  element.innerHTML = `    
    <div class="modal-dialog">
    <div class="modal-content">
      <div class="modal-header">
        <h1 class="modal-title fs-5" id="staticBackdropLabel">Modal title</h1>
        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>
      <div class="modal-body">
        Testing For stupid carter
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
        <button type="button" class="btn btn-primary">Understood</button>
      </div>
    </div>
  </div>
    `;

  //return the element in case it is needed for further logic
  return element;
}


