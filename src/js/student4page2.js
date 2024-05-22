// Author:
// Example starter JavaScript for disabling form submissions if there are invalid fields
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



// Post emails


// const url = 'https://full-stack-api-601.vercel.app/postEmail';
// const url = 'https://www.httpbin.org/status/403';
// const url = 'https://www.httpbin.org/status/200';
//
// fetch(url)
//     .then((response) => {
//         if (!response.ok) {
//             if (response.status === 403) throw Error(`You don't have access to this file`);
//             if (response.status === 404) throw Error('The requested file was not found');
//             // add some other status codes ...
//             throw Error('Something went wrong with your request');
//         }
//         return response.text();  //we only get here if there is no error
//     })
//     .then((res) => {
//         console.log(res);
//     })
//     .catch((error) => console.error(error.message));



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







// Get Blogs

const url = "https://full-stack-api-601.vercel.app/blog";
let currentPage = 1;
let blogsPerPage = 4;
let totalPages = 1;

function getBlogs() {
    fetch(url)
        .then((response) => response.json())
        .then((data) => {
            setupPagination(data.blogs);
            displayBlogs(data.blogs);
        })
        .catch((error) => console.log(error));
}

function displayBlogs(blogs) {
    let screenWidth = window.innerWidth;
    if (screenWidth >= 992) {
        blogsPerPage = 9;
    } else if (screenWidth >= 768) {
        blogsPerPage = 8;
    } else {
        blogsPerPage = 4;
    }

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
                                            Als de schermen verlicht worden en het publiek ademloos in hun stoelen zit, is het de visie van de regisseur die de kracht heeft om werelden tot leven te brengen en emoties te ontsteken. Met onze nieuwste blockbuster die de harten van kijkers verovert, hebben we het genoegen gehad om in gesprek te gaan met de meester achter de lens, de architect van ons epische avontuur.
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

    const pagination = document.getElementById("pagination");
    pagination.innerHTML = `
        <li class="page-item ${currentPage === 1 ? 'disabled' : ''}" id="prev-page">
            <a class="page-link" href="#" onclick="changePage(event, 'prev')">&lt;</a>
        </li>
    `;

    for (let i = 1; i <= totalPages; i++) {
        pagination.innerHTML += `
            <li class="page-item ${i === currentPage ? 'active' : ''}">
                <a class="page-link" href="#" onclick="changePage(event, ${i})">${i}</a>
            </li>
        `;
    }

    pagination.innerHTML += `
        <li class="page-item ${currentPage === totalPages ? 'disabled' : ''}" id="next-page">
            <a class="page-link" href="#" onclick="changePage(event, 'next')">&gt;</a>
        </li>
    `;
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







