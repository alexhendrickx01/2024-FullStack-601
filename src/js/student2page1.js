// Author:Maxim Balaban
const url = "https://full-stack-api-601.vercel.app/zalen";
const urlimages = "https://full-stack-api-601.vercel.app/zalenAfbeeldingen";
const zalenHTML = document.getElementById('zalen');


fetch(url)
    .then(res => res.json())
    .then(data => {
        const zalen = data.zalen;

        return fetch(urlimages)
            .then(res => res.json())
            .then(dataImg => {
                const Afbeeldingen = dataImg.Afbeeldingen;
                let html = '';

                let i = 0;

                zalen.forEach(zaal => {

                    if (i >= Afbeeldingen.length) {
                        i = 0;
                    }

                    html += `<div class="kaart col-md-4">
                            <div class="card">
                                <img src="${Afbeeldingen[i].Afbeelding}" class="card-img-top" alt="Starlight">
                                <div class="card-body">
                                    <h3 class="card-title">${zaal.Naam}</h3>
                                    <p class="card-text">${zaal.Beschrijving} <br><br> Huurprijs: € ${zaal.Huurprijs} per uur<br><br><br><a href="student2page1.html" class="btn btn-primary">Contact</a></p>
                                </div>
                            </div>
                        </div>`;


                    i++;
                });

                zalenHTML.innerHTML = html;
            });
    })







