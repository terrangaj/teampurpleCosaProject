/**
 * Render function to inject content into an HTML element
 * @param {*} element - css selector of element to inject content
 * @param {*} params - optional values, objects, or functions needed to render on the page
 */
export default function renderQuestionBox(
  element = document.createElement("div"),
  params = { messages: [] },
) {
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
        ...
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
        <button type="button" class="btn btn-primary">Understood</button>
      </div>
    </div>
  </div>
    `;

  return element;
}
