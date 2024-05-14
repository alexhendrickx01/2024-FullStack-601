// Author: Thibeau Aerts
const endpointLocations = 'https://full-stack-api-601.vercel.app/locations';
const locations = document.getElementById('locations');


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
                                <a href="student3page1.html" class="btn btn-secondary mt-4">Tickets bestellen</a>
                            </div>
                            <div class="d-flex justify-content-center mt-3">

                                <a href="https://www.instagram.com/${loctie.Naam}" target="_blank" class="instagram-link me-3">
                                    <i class="fab fa-instagram social-icon"></i>
                                </a>

                                <a href="https://www.facebook.com/${loctie.Naam}" target="_blank" class="facebook-link">
                                    <i class="fab fa-facebook social-icon"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>`
        })
        locations.innerHTML = html;
    })
