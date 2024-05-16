// Author:

const myCarouselElement = document.querySelector('#carouselSlideDeck')

const carousel = new bootstrap.Carousel(myCarouselElement, {
    interval: 0,
    touch: false
})



// Get emails


const url = "https://full-stack-api-601.vercel.app/getEmail";

function getEmail() {
    fetch(url)
        .then((response) => {
            console.log("response", response);
            return response.json();
        })
        .then((data) => {
            console.log("emails", data.emails);
            let cards = "";
            data.emails.forEach((email) => {
                cards += `
                    <div class="col-10 col-md-6 col-lg-2">
                        <div>
                            <p>${email.Email}</p>
                        </div>
                    </div>
                `;
            });
            document.getElementById("users").innerHTML = cards;
        })
        .catch((error) => console.log(error));
}

getEmail();



