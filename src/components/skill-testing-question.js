/* 
Filename:    skill-testing-question.js 
Student:     Team Purple (teampurple2026) 
Course:      COSA 195 (Systems Project) 
Date:        2026-06-01
Purpose:     Displays a random question from the provided facts JSON file and forces the user to answer a question before score submission
*/

/**
 * This function will append the skill testing question modal to the given element on the webpage.
 * @param {*} element
 * @returns
 */
export function renderSkillTestingQuestion(
  element = document.createElement("div") /*default - new div element*/,
) {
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
    <div class="modal-dialog modal-dialog-centered">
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
        <button type="button" class="btn btn-primary rounded-3" data-bs-dismiss="modal" id="closeQuestion" hidden>Continue</button>
      </div>
    </div>
  </div>
    `;

  //return the element in case it is needed for further logic
  return element;
}

/**
 * This function will take in a modal element, correct and incorrect functions, and an input question.
 * This will take show the skill testing question, populate it with the information from the input question,
 * then call correctResult or incorrectResult based on if the user got the question correct or incorrect.
 * @param {*} element
 * @param {*} correctResult
 * @param {*} incorrectResult
 * @param {*} inputQuestion
 * @returns
 */
export function showSkillTestingQuestion(
  element,
  correctResult = () => {
    console.log("Correct");
  },
  incorrectResult = () => {
    console.log("Incorrect");
  },
  inputQuestion = [
    {
      question: "How long is an average lengthed question?",
      answers: ["One", "Three", "Four", "Six"],
      correctAnswer: 2,
    },
  ],
) {
  let stqModal = new bootstrap.Modal("#" + element.getAttribute("id"));

  // Setup the modal first
  let random = Math.floor(Math.random() * inputQuestion.length);
  let question = inputQuestion[random].question;
  let answers = inputQuestion[random].answers;
  let correctAnswer = inputQuestion[random].correctAnswer;

  // Setup the title
  document.getElementById("questionTitle").innerText = question;

  // Setup the options
  let btnGroup = document.getElementById("skillTestingBtnGroup");
  btnGroup.innerHTML = "";

  for (let i = 0; i < answers.length; i++) {
    btnGroup.innerHTML += `
            <input type="radio" class="btn-check" name="btnAnswer" id="btnradio${i + 1}" value="${i}" autocomplete="off">
            <label class="btn btn-primary rounded-3 text-start" for="btnradio${i + 1}">${i + 1}. ${answers[i]}</label>`;
  }

  let correct;

  // Answer submission
  document.getElementById("submitAnswer").addEventListener("click", () => {
    correct = validateAnswer(correctAnswer);
  });

  // Call the function depending on the answer
  document.getElementById("closeQuestion").addEventListener("click", () => {
    if (correct) {
      correctResult();
    } else {
      incorrectResult();
    }
  });

  // Display the modal
  stqModal.show();

  return "Showing modal";
}

/**
 * Checks the select answer to the actual answer in the input question. Returns true
 * or false depending on the answer.
 * @returns
 */
function validateAnswer(correctAnswer) {
  let returnCorrect;

  // Check if one of the radiogroup buttons have been checked
  let checkedButton = document.querySelectorAll(
    'input[name="btnAnswer"]:checked',
  );
  // If one of the buttons have been checked, go through with the validation
  if (checkedButton.length !== 0) {
    let answer = parseInt(checkedButton[0].getAttribute("value"));

    if (answer === correctAnswer) {
      let label = document.querySelector(
        `label[for=${checkedButton[0].getAttribute("id")}]`,
      );
      label.setAttribute("class", "btn btn-success rounded-3 text-start");
      returnCorrect = true;
    } else {
      let label = document.querySelector(
        `label[for=${checkedButton[0].getAttribute("id")}]`,
      );

      label.setAttribute("class", "btn btn-danger rounded-3 text-start");
      document
        .querySelector(`label[for="btnradio${correctAnswer + 1}"]`)
        .setAttribute("class", "btn btn-success rounded-3 text-start");
      returnCorrect = false;
    }

    document.getElementById("submitAnswer").setAttribute("hidden", true);
    document.getElementById("closeQuestion").removeAttribute("hidden");
  }

  return returnCorrect;
}
