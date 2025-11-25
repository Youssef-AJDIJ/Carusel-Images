// definir variables
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const img = document.querySelectorAll('img');
const circulos = document.querySelectorAll('.circulo');


let imgActual = 0;

document.addEventListener('DOMContentLoaded', () => {
    
   carrusel(img, circulos);

    setInterval(() => {
        imgActual++;
        if (imgActual >= img.length) {
            imgActual = 0;
        }
        carrusel(img, circulos);
    }, 6000);

})  

prevBtn.addEventListener('click', () => {
    imgActual--;
    
    if (imgActual < 0) {
        imgActual = img.length - 1;
    }
    carrusel(img, circulos);
})

nextBtn.addEventListener('click', () => {
    imgActual++;
      
    if (imgActual >= img.length) {
        imgActual = 0;
    }
    carrusel(img, circulos);
})

circulos.forEach((circulo, index) => {
    circulo.addEventListener('click', () => {
       imgActual = index;
        carrusel(img, circulos);
    })
})  

function carrusel(fotos, circulos) {
    fotos.forEach((img) => {
            img.classList.remove('active');
            circulos.forEach((circulo) => {
                circulo.classList.remove('active');
            })
        })
        fotos[imgActual].classList.add('active');
        circulos[imgActual].classList.add('active');
}