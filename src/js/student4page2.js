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



