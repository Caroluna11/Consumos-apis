let contenedor = document.querySelector(".contenedor");
let btn = document.querySelector(".btn-cargar");
let token = "8DbWb59YISTTlbRH8qF05Omzn9p452E2bdd8kGHTwnIAZMYcsv0N6Mei";

btn.addEventListener("click", async () => {

    getApi();
});

async function getApi() {
    try {
        let url = "https://api.pexels.com/v1/curated?page=2&per_page=40";
        let data = await fetch(url, {
            headers: {
                "Authorization": token
            }
        });
        let response = await data.json();
        let fotos = response.photos;
        //let imagenesLimitadas = imagenes.slice(0, 20); // Limitar a las primeras 20 imágenes
        console.log(fotos);

        fotos.forEach((imagen) => {
            contenedor.innerHTML += `
            <h3>${imagen.alt}</h3>
            <img src="${imagen.src.landscape}" alt="${imagen.alt}">
            <hr>
            `;
        });
    } catch (error) {
        console.error("Error al obtener las imágenes:", error);
    }

}