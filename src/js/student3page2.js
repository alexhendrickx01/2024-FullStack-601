// Author: Robbe Claes
const urlfilms = "https://full-stack-api-601.vercel.app/films";
const urlimages = "https://full-stack-api-601.vercel.app/filmAfbeeldingen";
const comingSoonHTML = document.getElementById('comingSoon');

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

                let htmlComingSoon = '';

                const now = new Date();
                const sevenDaysFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

                films.forEach(film => {
                    const releaseDate = new Date(film['Release datum']);

                    // If the movie hasn't been released yet and is more than 7 days away, include it in the "Coming Soon" section
                    if (releaseDate > sevenDaysFromNow) {
                        // Match film with its image using Id
                        const afbeelding = afbeeldingen.find(img => img.Id === film.Id);
                        if (!afbeelding) {
                            console.warn(`No image found for film ID ${film.Id}`);
                            return; // Skip this film if no image found
                        }

                        htmlComingSoon += generateComingSoonHTML(film, afbeelding);
                    }
                });

                console.log('Generated HTML for Coming Soon Films:', htmlComingSoon);

                // Update HTML for the "Coming Soon" section
                if (comingSoonHTML) {
                    if (htmlComingSoon) {
                        comingSoonHTML.innerHTML = htmlComingSoon;
                    } else {
                        comingSoonHTML.innerHTML = "<p>No movies coming soon at the moment.</p>";
                    }
                } else {
                    console.error('comingSoon element not found');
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
// Function to generate HTML for a film in the "Coming Soon" section
function generateComingSoonHTML(film, afbeelding) {
    return `<section class="film text-white my-5">
                <div class="container">
                    <div class="mx-5 row flex-md-row justify-content-md-between">
                        <div class="col-md-4">
                            <img src="${afbeelding.Afbeelding}" alt="comingsoon" style="width: 100%; height: auto;"
                                 class="border border-white">
                        </div>
                        <div class="col-md-8 border-start border-white row flex-column justify-content-center mt-3">
                            <div>
                                <h3 class="text-info">${film.Titel}</h3>
                                <p><span class="text-info">Release datum</span> ${film['Release datum']}</p>
                                <p><span class="text-info">Van</span> ${film.Regisseur}</p>
                                <p><span class="text-info">Beschrijving</span><br>${film.Beschrijving}</p>
                                <a href="https://www.youtube.com/watch?v=coD8Yem9K7Iautoplay=1" target="_blank" class="btn btn-primary border-white">Bekijk trailer</a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>`;
}

