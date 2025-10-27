const imgDepois = document.getElementById("imgDepois");
const imgAntes = document.getElementById("imgAntes");
const ctx = imgAntes.getContext("2d",{ willReadFrequently: true });
const ctx2 = imgDepois.getContext("2d",{ willReadFrequently: true });

import { desenharImagem,niveisDeCinza } from "../../utils.js";

let img = new Image();
img.src = "Imagens/barbara.png"; 
let originalImageData;

img.onload = ()=>{
    desenharImagem(img, imgAntes, ctx, 200, 200);
    desenharImagem(img, imgDepois, ctx2,200, 200);
    
    originalImageData = ctx2.getImageData(0, 0, ctx2.canvas.width, ctx2.canvas.height);

    negativo(ctx2)
}

function negativo(ctx){
    const imageData = ctx.getImageData(0, 0, ctx.canvas.width, ctx.canvas.height);
    const pixels = imageData.data;
    const L = niveisDeCinza(imageData);

    for (let i = 0; i < pixels.length; i += 4) {
        const r = pixels[i];        
        const g = pixels[i + 1];
        const b = pixels[i + 2];
        const pixelCinza = (r+g+b)/ 3;

        pixels[i] = L - pixelCinza
        pixels[i + 1] =  L - pixelCinza
        pixels[i + 2] =  L - pixelCinza
    }

    ctx.putImageData(imageData, 0, 0);
}


const imagens = document.querySelectorAll('.galeria img');

imagens.forEach(img => {
    img.addEventListener('click', () => {
    const imagem = new Image();
    imagem.src = img.src;
    imagem.onload = () => {
        desenharImagem(imagem, imgAntes, ctx, 200, 200);
        desenharImagem(imagem, imgDepois, ctx2,200, 200);

        originalImageData = ctx2.getImageData(0, 0, ctx2.canvas.width, ctx2.canvas.height);

        negativo(ctx2)
    }})
})