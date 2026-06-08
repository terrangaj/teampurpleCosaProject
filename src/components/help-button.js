export default function renderHelpButton(
  element = document.createElement("div"),
  params = {
    helpHTML: "Nothing to show",
  },
) {
  element.innerHTML += `<img src="/images/q-icon.svg" id="helpButton" class="rounded helpIcon" alt="help" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasRight" aria-controls="offcanvasRight">
            <div class="offcanvas offcanvas-end" tabindex="-1" id="offcanvasRight" aria-labelledby="offcanvasRightLabel">
              <div class="offcanvas-header">
                <h5 id="offcanvasRightLabel" class="fs-1">Rules</h5>
                <button type="button" class="btn-close text-reset" data-bs-dismiss="offcanvas" id="closeHelp" aria-label="Close"></button>
              </div>
              <div class="offcanvas-body fs-5 text-center">
                ${params.helpHTML}
              </div>
            </div>
          
    `;
    return element;
}
