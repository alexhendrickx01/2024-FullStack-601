(() => {
    'use strict'

    // Fetch all the forms we want to apply custom Bootstrap validation styles to
    const forms = document.querySelectorAll('.needs-validation')

    // Loop over them and prevent submission
    Array.from(forms).forEach(form => {
        form.addEventListener('submit', event => {
            if (!form.checkValidity()) {
                event.preventDefault()
                event.stopPropagation()
            }

            form.classList.add('was-validated')
        }, false)
    })
})()

let submitButton = document.getElementById("send");
let isSending = false;

submitButton.addEventListener("click", function sendEmail(event) {
    event.preventDefault();

    if (isSending) {
        console.log('Een e-mail wordt al verzonden. Wacht even.');
        return;
    }

    const emailInput = document.getElementById("inputEmail");
    const email = emailInput.value;

    if (!email) {
        console.error('E-mailadres is verplicht');
        return;
    }

    isSending = true;

    postEmail(email)
        .then(() => {
            emailInput.value = "";
            isSending = false;

            // Haal de laatste ingediende e-mail op
            getEmail();
        })
        .catch((error) => {
            console.error('Er is een fout opgetreden bij het verzenden van de e-mail:', error);
            isSending = false;
        });
});

const postEmail = (email) => {
    // Bouw het verzoeklichaam
    const body = { email: email };

    // URL om data naar te sturen
    const url = "https://full-stack-api-601.vercel.app/postEmail";

    const options = {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(body)
    };

    return fetch(url, options)
        .then((response) => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        });
};

// URL voor het ophalen van de laatste e-mail
const url1 = "https://full-stack-api-601.vercel.app/getEmail";

function getEmail() {
    fetch(url1)
        .then((response) => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then((data) => {
            const latestEmail = data.emails[data.emails.length - 1];
            let card = "";
            if (latestEmail) {
                card = `
                        <h2>Je hebt succesvol gesubscribed aan onze blog!</h2>
                        <p>${latestEmail.Email}</p>
                        `;
            } else {
                card = "<p>Geen e-mails gevonden</p>";
            }
            document.getElementById("users").innerHTML = card;

            // Toon de modal na het bijwerken van de inhoud
            const successModal = new bootstrap.Modal(document.getElementById('successModal'));
            successModal.show();
        })
        .catch((error) => console.error('Er is een fout opgetreden bij het ophalen van de e-mail:', error));
}












// get Blogs

const url = "https://full-stack-api-601.vercel.app/blog";
let currentPage = 1;
let blogsPerPage = 4;
let totalPages = 1;

function setBlogsPerPage() {
    let screenWidth = window.innerWidth;
    if (screenWidth >= 992) {
        blogsPerPage = 9;
    } else if (screenWidth >= 768) {
        blogsPerPage = 8;
    } else {
        blogsPerPage = 4;
    }
}

function getBlogs() {
    fetch(url)
        .then((response) => response.json())
        .then((data) => {
            setBlogsPerPage();
            setupPagination(data.blogs);
            displayBlogs(data.blogs);
        })
        .catch((error) => console.log(error));
}

function displayBlogs(blogs) {
    const start = (currentPage - 1) * blogsPerPage;
    const end = start + blogsPerPage;
    const blogsToDisplay = blogs.slice(start, end);

    let cards = "";
    blogsToDisplay.forEach((blogObj) => {
        const blogKey = Object.keys(blogObj)[0];
        const blog = blogObj[blogKey];
        cards += `
            <div class="col-md-6 col-lg-4 my-3">
                <div class="card blogheight-md blogheight-lg blogheight-xl">
                    <img src="${blog.Afbeelding}" class="card-img-top" alt="card2">
                    <div class="card-body text-center row flex-column justify-content-between">
                        <div>
                            <h5 class="card-title align-self-start">${blog.Titel}</h5>
                            <p class="card-text align-self-end"><small class="text-muted">${blog.Datum}</small></p>
                        </div>
                        <div>
                            <button type="button" class="btn btn-primary align-self-end" data-bs-toggle="modal" data-bs-target="#modal2">
                                Lees Meer
                            </button>
                        </div>
                        <div class="modal fade" id="modal2" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                            <div class="modal-dialog modal-dialog-scrollable modal-lg">
                                <div class="modal-content">
                                    <div class="modal-header">
                                        <h5 class="modal-title">${blog.Titel}</h5>
                                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                    </div>
                                    <div class="modal-body">
                                        <p>
                                            ${blog.Inhoud}
                                        </p>
                                        <img src="${blog.Afbeelding}" class="card-img-top" alt="card2">
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
    document.getElementById("blogs").innerHTML = cards;
}

function setupPagination(blogs) {
    totalPages = Math.ceil(blogs.length / blogsPerPage);

    const paginationElements = document.querySelectorAll(".pagination");
    paginationElements.forEach(pagination => {
        pagination.innerHTML = '';

        if (currentPage > 1) {
            pagination.innerHTML += `
                <li class="page-item" id="prev-page">
                    <a class="page-link" href="#" onclick="changePage(event, 'prev')">&lt;</a>
                </li>
            `;
        }

        for (let i = 1; i <= totalPages; i++) {
            pagination.innerHTML += `
                <li class="page-item ${i === currentPage ? 'active' : ''}">
                    <a class="page-link" href="#" onclick="changePage(event, ${i})">${i}</a>
                </li>
            `;
        }

        if (currentPage < totalPages) {
            pagination.innerHTML += `
                <li class="page-item" id="next-page">
                    <a class="page-link" href="#" onclick="changePage(event, 'next')">&gt;</a>
                </li>
            `;
        }
    });
}

function changePage(event, directionOrPage) {
    event.preventDefault();

    if (typeof directionOrPage === 'number') {
        currentPage = directionOrPage;
    } else {
        if (directionOrPage === 'next' && currentPage < totalPages) {
            currentPage++;
        } else if (directionOrPage === 'prev' && currentPage > 1) {
            currentPage--;
        }
    }
    getBlogs();
}

window.addEventListener('resize', () => {
    getBlogs();
});

getBlogs();
