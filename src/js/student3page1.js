// Author: Robbe Claes
const urlfilms = "https://full-stack-api-601.vercel.app/films";
const urlimages = "https://full-stack-api-601.vercel.app/filmAfbeeldingen";
const filmNieuwHTML = document.getElementById('filmNieuw');
const filmLaatsteKansHTML = document.getElementById('filmLaatsteKans');
const filmAvantPremHTML = document.getElementById('filmAvantPrem');

fetch(urlfilms)
    .then(res => res.json())
    .then(data => {
        console.log('Films data:', data);

        // Ensure the response has a 'films' array
        const films = data.films;
        if (!films || !Array.isArray(films)) {
            throw new Error('Invalid films data structure');
        }

        return fetch(urlimages)
            .then(res => res.json())
            .then(dataImg => {
                console.log('Images data:', dataImg);

                // Ensure the response has a 'Film Afbeeldingen' array
                const afbeeldingen = dataImg['Film Afbeeldingen'];
                if (!afbeeldingen || !Array.isArray(afbeeldingen)) {
                    throw new Error('Invalid images data structure');
                }

                let htmlNieuw = '';
                let htmlLaatsteKans = '';
                let htmlAvantPrem = '';

                const now = new Date();
                const sevenDaysFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

                films.forEach(film => {
                    // Match film with its image using Id
                    const afbeelding = afbeeldingen.find(img => img.Id === film.Id);
                    if (!afbeelding) {
                        console.warn(`No image found for film ID ${film.Id}`);
                        return; // Skip this film if no image found
                    }

                    const releaseDate = new Date(film['Release datum']);

                    // If the movie hasn't been released yet and is more than 7 days away, skip it
                    if (releaseDate > now && releaseDate > sevenDaysFromNow) {
                        return;
                    }

                    // Determine which category the film belongs to
                    const timeDiff = now.getTime() - releaseDate.getTime();
                    const daysDiff = timeDiff / (1000 * 3600 * 24);

                    if (daysDiff > 30 * 4) {
                        htmlLaatsteKans += generateFilmHTML(film, afbeelding);
                    } else if (daysDiff < 7) {
                        htmlAvantPrem += generateFilmHTML(film, afbeelding);
                    } else {
                        htmlNieuw += generateFilmHTML(film, afbeelding);
                    }
                });

                console.log('Generated HTML for Nieuwe Films:', htmlNieuw);
                console.log('Generated HTML for Laatste Kans Films:', htmlLaatsteKans);
                console.log('Generated HTML for Avant-Première Films:', htmlAvantPrem);

                // Update HTML for each section
                if (filmNieuwHTML) {
                    filmNieuwHTML.innerHTML = htmlNieuw;
                } else {
                    console.error('filmNieuw element not found');
                }

                if (filmLaatsteKansHTML) {
                    filmLaatsteKansHTML.innerHTML = htmlLaatsteKans;
                } else {
                    console.error('filmLaatsteKans element not found');
                }

                if (filmAvantPremHTML) {
                    if (htmlAvantPrem) {
                        filmAvantPremHTML.innerHTML = htmlAvantPrem;
                    } else {
                        filmAvantPremHTML.innerHTML = "<p>No movies in Avant-Première at the moment.</p>";
                    }
                } else {
                    console.error('filmAvantPrem element not found');
                }
            })
            .catch(error => {
                console.error('Something went wrong with images fetch:', error);
            });
    })
    .catch(error => {
        console.error('Something went wrong with films fetch:', error);
    });

document.addEventListener('DOMContentLoaded', (event) => {
    const filmDetailsModal = document.getElementById('filmDetailsModal');
    filmDetailsModal.addEventListener('show.bs.modal', function (event) {
        console.log(event.relatedTarget);
        const button = event.relatedTarget; // Button that triggered the modal
        const title = button.getAttribute('data-title');
        const director = button.getAttribute('data-director');
        const genre = button.getAttribute('data-genre')
        const length = button.getAttribute('data-length');
        const description = button.getAttribute('data-description');
        const image = button.getAttribute('data-image');

        // Update the modal's content
        const modalTitle = filmDetailsModal.querySelector('#modalFilmTitle');
        const modalDirector = filmDetailsModal.querySelector('#modalFilmDirector');
        const modalGenre = filmDetailsModal.querySelector('#modalFilmGenre')
        const modalLength = filmDetailsModal.querySelector('#modalFilmLength');
        const modalDescription = filmDetailsModal.querySelector('#modalFilmDescription');
        const modalImage = filmDetailsModal.querySelector('#modalFilmImage');

        modalTitle.textContent = title;
        modalDirector.textContent = director;
        modalGenre.textContent = genre
        modalLength.textContent = length;
        modalDescription.textContent = description;
        modalImage.src = image;

        getTicketsButton.textContent = 'Get Tickets';
        getTicketsButton.disabled = false;
    });

    const getTicketsButton = document.getElementById('getTicketsButton');
    getTicketsButton.addEventListener('click', function () {
        getTicketsButton.textContent = 'Sold out';
        getTicketsButton.disabled = true;
    });
});

document.addEventListener('DOMContentLoaded', function () {
    const detailButtons = document.querySelectorAll('.carousel-item .btn.btn-primary');
    detailButtons.forEach(button => {
        button.addEventListener('click', function () {
            // Scroll to the section with the ID "desiredSectionId"
            document.querySelector('#searchbar').scrollIntoView({ behavior: 'smooth' });
        });
    });
});

document.addEventListener('DOMContentLoaded', function () {
    const searchInput = document.querySelector('.input-group input');
    const searchButton = document.querySelector('.input-group button');

    // Function to handle search
    const performSearch = function () {
        const searchTerm = searchInput.value.trim().toLowerCase();
        const filmTitles = document.querySelectorAll('.film1 .card-title');

        filmTitles.forEach(titleElement => {
            const title = titleElement.textContent.trim().toLowerCase();
            if (title.includes(searchTerm)) {
                const detailsButton = titleElement.closest('.film1').querySelector('.card-btn');
                detailsButton.click();

                // Scroll smoothly to the card
                const card = detailsButton.closest('.film1');
                card.scrollIntoView({ behavior: 'smooth' });
            }
        });
    };

    // Search when clicking the button
    searchButton.addEventListener('click', performSearch);

    // Search when pressing Enter key
    searchInput.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') {
            event.preventDefault(); // Prevent form submission
            performSearch();
        }
    });

    // When clicking outside the search bar, clear the input field
    document.addEventListener('click', function (event) {
        if (!event.target.closest('.input-group')) {
            searchInput.value = '';
        }
    });
});

// Function to generate HTML for a film
function generateFilmHTML(film, afbeelding) {
    return `<div class="position-relative film1 mb-4" style="width: 16rem;">
                <img src="${afbeelding.Afbeelding}" class="card-img-top border border-white" alt="...">
                <img src="assets/student3/al.png" class="kijkwijzer-rating position-absolute top-0 end-0" alt="">
                <button
                    class="btn btn-primary btn-lg card-btn position-absolute bottom-0 start-50 translate-middle-x border border-white"
                    style="margin-bottom: 150px"
                    data-bs-toggle="modal"
                    data-bs-target="#filmDetailsModal"
                    data-title="${film.Titel}"
                    data-director="${film.Regisseur}"
                    data-genre="${film.Genre}"
                    data-length="${film['Lengte (min)']}"
                    data-description="${film.Beschrijving}"
                    data-image="${afbeelding.Afbeelding}"
                >Details</button>
                <div class="card-body pt-2">
                    <h4 class="card-title">${film.Titel}</h4>
                </div>
            </div>`;
}

