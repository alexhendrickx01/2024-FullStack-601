// Author: Thibeau Aerts
const endpointLocations = 'https://full-stack-api-601.vercel.app/locations';
const locations = document.getElementById('locations');

function postButton(){
    // Event listener toevoegen aan elke knop binnen de locaties
    document.querySelectorAll('.knop, .instagram-link, .facebook-link').forEach(item => {
        item.addEventListener('click', event => {
            let geklikteLink = event.currentTarget.getAttribute('data-link');
            let datum = getCurrentDateTime();
            console.log("verstuur");

            // Verstuur gegevens via de API
            fetch('https://full-stack-api-601.vercel.app/geklikteKnoppen', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    knopNaam: geklikteLink,
                    datum: datum.date,
                    tijd: datum.time
                })
            })
                .then(response => response.json())
                .then(data => {
                    console.log(data); //als controle de response in de console printen

                    // uit de response de juiste link halen
                    if (geklikteLink.startsWith('tickets-')) {
                        // Als het een tickets-link is
                        window.location.href = '/student3page1.html';
                    } else if (geklikteLink.startsWith('instagram-')) {
                        // Als het een Instagram-link is
                        window.location.href = 'https://www.instagram.com/' + geklikteLink.substring(10);
                    } else if (geklikteLink.startsWith('facebook-')) {
                        // Als het een Facebook-link is
                        window.location.href = 'https://www.facebook.com/' + geklikteLink.substring(9);
                    }
                })
                .catch(error => {
                    console.error('Fout bij het versturen van gegevens:', error); // error laten zien in de console
                });
        });
    });
}


function getLocations() {
    //fetch locations
    fetch(endpointLocations)
        .then(res => res.json())
        .then(data => data.locaties)
        .then(locaties => {
            let html = '';
            locaties.forEach(loctie => {
                html += `<div class="col-lg-4 mb-4">
                        <div class="card">
                            <img src="assets/student1/locatie${loctie.Id}.jpg" class="card-img-top" alt="Locatie 1">
                            <div class="card-body">
                                <h5 class="card-title">${loctie.Naam}</h5>
                                <p class="card-text">Adres: ${loctie.Adres}</p>
                                <table class="table">
                                    <thead>
                                    <tr>
                                        <th>Dag</th>
                                        <th>Openingstijden</th>
                                    </tr>
                                    </thead>
                                    <tbody>
                                    <tr>
                                        <td>Maandag - Vrijdag</td>
                                        <td>${loctie.Maandag_Vrijdag}</td>
                                    </tr>
                                    <tr>
                                        <td>Zaterdag</td>
                                        <td>${loctie.Zaterdag}</td>
                                    </tr>
                                    <tr>
                                        <td>Zondag</td>
                                        <td>${loctie.Zondag}</td>
                                    </tr>
                                    </tbody>
                                </table>
                                <h6>Zalen</h6>
                                <p>${loctie.Zalen}</p>
                                <h6>Technieken en Effecten</h6>
                                <p>${loctie.Technieken_en_Effecten}</p>
                                <div class="accordion">
                                    <div class="accordion-item">
                                        <h2 class="accordion-header">
                                            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                                                Map
                                            </button>
                                        </h2>
                                        <div id="collapseOne" class="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                            <div class="accordion-body">
                                                <iframe src="${loctie.LinkMap}" width="100%" height="300" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="text-center">
                                    <button class="btn btn-secondary mt-4 knop" data-link="tickets-${loctie.Naam}">Tickets bestellen</button>
                                </div>
                                <div class="d-flex justify-content-center mt-3">
                                    <button class="instagram-link me-3 social-icon" data-link="instagram-${loctie.Naam}">
                                        <i class="fab fa-instagram"></i>
                                    </button>
                                    <button class="facebook-link social-icon" data-link="facebook-${loctie.Naam}">
                                        <i class="fab fa-facebook"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>`
            })
            locations.innerHTML = html;

            postButton();

        })
        .catch(error => {
            console.error('Gegevens niet gevonden: ', error);
        })
}

//functie om datum en tijd op te vragen
function getCurrentDateTime() {
    let now = new Date();
    let date = now.toISOString().slice(0, 10);
    let time = now.toLocaleTimeString();
    return { date: date, time: time };
}

getLocations();
