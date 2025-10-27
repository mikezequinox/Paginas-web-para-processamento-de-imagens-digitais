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

    transfPotencia(originalImageData,ctx2,1,1);
}

function transfPotencia(imgData,ctx,c,y){
    const imageData = ctx.createImageData(imgData.width, imgData.height);
    imageData.data.set(imgData.data);
    const pixels = imageData.data;
    const L = niveisDeCinza(imageData);
    
    for (let i = 0; i < pixels.length; i += 4) {
        const r = pixels[i];        
        const g = pixels[i + 1];
        const b = pixels[i + 2];
        const pixelCinza = ((r+g+b)/ 3)/255;
        
        pixels[i] = (c*pixelCinza**y)*255
        pixels[i + 1] = (c *pixelCinza**y)*255
        pixels[i + 2] = (c *pixelCinza**y)*255
    }

    ctx.putImageData(imageData, 0, 0);
}

const slider = document.getElementById("slider");
const valor = document.getElementById("valor");
const slider2 = document.getElementById("slider2");
const valor2 = document.getElementById("valor2");

valor.textContent = slider.value;
valor2.textContent = slider2.value;

slider.addEventListener("input", () => {
    valor.textContent = slider.value;
    valor2.textContent = slider2.value;
    transfPotencia(originalImageData,ctx2,Number(slider.value),Number(slider2.value));
});

slider2.addEventListener("input", () => {
    valor.textContent = slider.value;
    valor2.textContent = slider2.value;
    transfPotencia(originalImageData,ctx2,Number(slider.value),Number(slider2.value));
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

        transfPotencia(originalImageData,ctx2,1,1);
    }})
})