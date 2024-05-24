// Author: Thibeau Aerts
const endpointFaq = 'https://full-stack-api-601.vercel.app/faq';
const buttons = document.getElementById('buttons');
const questions = document.getElementById('questions');

function getFaq() {
    fetch(endpointFaq)
        .then(res => res.json())
        .then(data => data.faq)
        .then(faq => {
            let htmlButtons = '';
            let htmlFaq = '';
            faq.forEach(categorie => {
                //naam van de categorie ophalen
                let name = Object.keys(categorie)[0];
                htmlButtons += `<div class="col-12 col-md-6 col-xl-3 mb-3">
                                        <a href="#${name}">
                                            <button class="btn btn-light w-100 p-4">
                                                <i class="fa-solid fa-question fa-beat FAQ_icon"></i>
                                                <p class="h5 fw-bold mb-0 mt-2">${name}</p>
                                            </button>
                                        </a>
                                    </div>
                        `
                //vragen van deze categorie in een array steken
                let questions = categorie[name];

                //titel van de vragenreeks
                htmlFaq += `<h3 class="text-center mb-4 mt-5" id="${name}">${name}</h3>`

                //accordeon beginnen

                htmlFaq += `<div class="accordion" id="${name}Accordion">`

                //variabele op true zetten om te zeggen dat het de eerste vraag is
                let firstQuestion = true;

                //vragen doorlopen
                questions.forEach((question) => {
                    let nameNoSpaces = name.replace(/[^\w\s]/gi, '').replace(/\s+/g, ''); //we vervangen alle spaties en speciale tekens om te gebruiken in de id's

                    let headingId = nameNoSpaces + 'Heading' + (question.Id);
                    let collapseId = nameNoSpaces + 'Collapse' + (question.Id);
                    console.log(headingId)

                    htmlFaq += `
                                <div class="accordion-item">
                                    <h2 class="accordion-header" id="${headingId}">
                                        <button class="accordion-button${firstQuestion ? '' : ' collapsed'}" type="button" data-bs-toggle="collapse" data-bs-target="#${collapseId}" aria-expanded="${firstQuestion ? 'true' : 'false'}" aria-controls="${collapseId}">
                                            ${question.Vraag}
                                        </button>
                                    </h2>
                                    <div id="${collapseId}" class="accordion-collapse collapse${firstQuestion ? ' show' : ''}" aria-labelledby="${headingId}" data-bs-parent="#${nameNoSpaces}Accordion">
                                        <div class="accordion-body">
                                            ${question.Antwoord}
                                        </div>
                                    </div>
                                </div>
                            `;
                    firstQuestion = false;
                });
                htmlFaq += '</div>';
            })
            buttons.innerHTML = htmlButtons;
            questions.innerHTML = htmlFaq;
        })
}

getFaq();
