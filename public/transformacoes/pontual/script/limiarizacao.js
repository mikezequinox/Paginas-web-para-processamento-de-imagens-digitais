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

    slider.max = niveisDeCinza(originalImageData) - 1;
    limiarizacao(originalImageData,ctx2,128);
}

function limiarizacao(imgData,ctx,limiar){
    const imageData = ctx.createImageData(imgData.width, imgData.height);
    imageData.data.set(imgData.data);
    const pixels = imageData.data;
    const L = niveisDeCinza(imageData);
    
    for (let i = 0; i < pixels.length; i += 4) {
        const r = pixels[i];        
        const g = pixels[i + 1];
        const b = pixels[i + 2];
        const pixelCinza = (r+g+b)/ 3;
        const valorBinario = pixelCinza >= limiar ? (L-1) : 0;

        pixels[i] = valorBinario;     
        pixels[i + 1] = valorBinario; 
        pixels[i + 2] = valorBinario; 
    }

    ctx.putImageData(imageData, 0, 0);
}

const slider = document.getElementById("slider");
const valor = document.getElementById("valor");

valor.textContent = slider.value;

slider.addEventListener("input", () => {
    valor.textContent = slider.value;
    limiarizacao(originalImageData,ctx2,Number(slider.value));
});

const imagens = document.querySelectorAll('.galeria img');

imagens.forEach(img => {
    img.addEventListener('click', () => {
    const imagem = new Image();
    imagem.src = img.src;
    imagem.onload = () => {
        desenharImagem(imagem, imgAntes, ctx, 200, 200);
        desenharImagem(imagem, imgDepois, ctx2,200, 200);
        
        originalImageData = ctx2.getImageData(0, 0, ctx2.canvas.width, ctx2.canvas.height);

        slider.max = niveisDeCinza(originalImageData) - 1;
        limiarizacao(originalImageData,ctx2,128);
    }})
})