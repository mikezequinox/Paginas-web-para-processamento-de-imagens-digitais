const imgDepois = document.getElementById("imgDepois");
const imgAntes = document.getElementById("imgAntes");
const ctx = imgAntes.getContext("2d",{ willReadFrequently: true });
const ctx2 = imgDepois.getContext("2d",{ willReadFrequently: true });

import { desenharImagem,niveisDeCinza,pixelsCinza } from "../../utils.js";

let img = new Image();
img.src = "Imagens/barbara.png"; 
let originalImageData;


img.onload = ()=>{
    desenharImagem(img, imgAntes, ctx, 200, 200);
    desenharImagem(img, imgDepois, ctx2,200, 200);
    
    originalImageData = ctx2.getImageData(0, 0, ctx2.canvas.width, ctx2.canvas.height);

    alargContraste(originalImageData,ctx2,1,255);
}

function alargContraste(imgData,ctx,smin,smax){
    const imageData = ctx.createImageData(imgData.width, imgData.height);
    imageData.data.set(imgData.data);
    const pixelsCanva = imageData.data;
    const pixels = pixelsCinza(imageData,'vector')
    const L = niveisDeCinza(imageData);
    
    const rMin = pixels.reduce((a,b) => Math.min(a,b));
    const rMax = pixels.reduce((a,b) => Math.max(a,b));

    for(let i=0, j=0;i<pixelsCanva.length;j++,i+=4)
    {
        let novoPixel = ((smax-smin)/(rMax-rMin)) * (pixels[j] - rMin) + smin

        pixelsCanva[i] = novoPixel
        pixelsCanva[i+1] = novoPixel
        pixelsCanva[i+2] = novoPixel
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
    alargContraste(originalImageData,ctx2,Number(slider.value),Number(slider2.value));
});

slider2.addEventListener("input", () => {
    valor.textContent = slider.value;
    valor2.textContent = slider2.value;
    alargContraste(originalImageData,ctx2,Number(slider.value),Number(slider2.value));
});

const imagens = document.querySelectorAll('.galeria img');

imagens.forEach(img => {
    img.addEventListener('click', () => {
    const imagem = new Image();
    imagem.src = img.src;
    imagem.onload = () => {
        desenharImagem(img, imgAntes, ctx, 200, 200);
        desenharImagem(img, imgDepois, ctx2,200, 200);

        originalImageData = ctx2.getImageData(0, 0, ctx2.canvas.width, ctx2.canvas.height);

        alargContraste(originalImageData,ctx2,1,255);
        };
    });
});