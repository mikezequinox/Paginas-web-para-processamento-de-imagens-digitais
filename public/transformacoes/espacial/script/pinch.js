const imgDepois = document.getElementById("imgDepois");
const imgAntes = document.getElementById("imgAntes");
const ctx = imgAntes.getContext("2d",{ willReadFrequently: true });
const ctx2 = imgDepois.getContext("2d",{ willReadFrequently: true });
const imgDepoisV = document.getElementById("imgDepoisV");
const imgAntesV = document.getElementById("imgAntesV");
const ctxV = imgAntesV.getContext("2d",{ willReadFrequently: true });
const ctx2V = imgDepoisV.getContext("2d",{ willReadFrequently: true });

import { desenharImagem, niveisDeCinza, pixelsCinza} from "../../utils.js";

let img = new Image();
img.src = "Imagens/barbara.png"; 
let originalImageData;

img.onload = ()=>{
    desenharImagem(img, imgAntes, ctx, 200, 200);
    desenharImagem(img, imgDepois, ctx2,200, 200);
    desenharImagem(img, imgAntesV, ctxV, 200, 200);
    desenharImagem(img, imgDepoisV, ctx2V,200, 200);
    
    
    originalImageData = ctx2.getImageData(0, 0, ctx2.canvas.width, ctx2.canvas.height);
    pinchWarp(originalImageData,ctx2, 3);
    pinchVerticalWarp(originalImageData,ctx2V, 3);
}
function pinchWarp(originalImageData, ctx, Fmax = 3.0) {
  const { width: C, height: R } = originalImageData;
  const ip = Math.floor(R / 2);
  const pixels = originalImageData.data;
  const novaImg = ctx.createImageData(C, R);
  const novoData = novaImg.data;

  const F = new Array(R);
  for (let i = 0; i < R; i++) {
    if (i <= ip) F[i] = ((Fmax - 1) / ip) * i + 1;
    else F[i] = (-(Fmax - 1) / (R - 1 - ip)) * (i - ip) + Fmax;
  }

  const centro = C / 2;

  // Mapeamento inverso + vizinho mais próximo
  for (let i = 0; i < R; i++) {
    for (let j = 0; j < C; j++) {
      const escala = F[i];
      // inverso do mapeamento (pixel original correspondente)
      const oldX = (j - centro) / escala + centro;
      const ix = Math.round(oldX);

      if (ix >= 0 && ix < C) {
        const srcIdx = (i * C + ix) * 4;
        const dstIdx = (i * C + j) * 4;
        novoData[dstIdx] = pixels[srcIdx];
        novoData[dstIdx + 1] = pixels[srcIdx + 1];
        novoData[dstIdx + 2] = pixels[srcIdx + 2];
        novoData[dstIdx + 3] = 255;
      }
    }
  }

  ctx.putImageData(novaImg, 0, 0);
}

function pinchVerticalWarp(originalImageData, ctx, Fmax = 3.0) {
  const { width: C, height: R } = originalImageData;
  const ip = R / 2;
  const pixels = originalImageData.data;
  const novaImg = ctx.createImageData(C, R);
  const novoData = novaImg.data;
  const centro = C / 2;

  for (let i = 0; i < R; i++) {
    let F;
    if (i <= ip) F = -((Fmax - 1) / (R - ip)) * (i - ip) + 1;
    else F = ((Fmax - 1) / (R - ip)) * (i - ip) + 1;

    for (let j = 0; j < C; j++) {
      const oldX = (j - centro) / F + centro;
      const ix = Math.round(oldX);

      if (ix >= 0 && ix < C) {
        const src = (i * C + ix) * 4;
        const dst = (i * C + j) * 4;
        novoData[dst] = pixels[src];
        novoData[dst + 1] = pixels[src + 1];
        novoData[dst + 2] = pixels[src + 2];
        novoData[dst + 3] = 255;
      }
    }
  }

  ctx.putImageData(novaImg, 0, 0);
}

const slider = document.getElementById("sliderPinch");
const valor = document.getElementById("valor");

const sliderV = document.getElementById("sliderPinchV");
const valorV = document.getElementById("valorV");

valor.textContent = slider.value;
valorV.textContent = sliderV.value;

slider.addEventListener("input", () => {
    valor.textContent = slider.value;
    pinchWarp(originalImageData,ctx2, Number(slider.value));
});

sliderV.addEventListener("input", () => {
    valorV.textContent = sliderV.value;
    pinchVerticalWarp(originalImageData,ctx2V, Number(sliderV.value));
});

const imagens = document.querySelectorAll('.galeria img');

imagens.forEach(img => {
    img.addEventListener('click', () => {
    const imagem = new Image();
    imagem.src = img.src;
    imagem.onload = () => {
          desenharImagem(img, imgAntes, ctx, 200, 200);
          desenharImagem(img, imgDepois, ctx2,200, 200);
          desenharImagem(img, imgAntesV, ctxV, 200, 200);
          desenharImagem(img, imgDepoisV, ctx2V,200, 200);


          originalImageData = ctx2.getImageData(0, 0, ctx2.canvas.width, ctx2.canvas.height);
          pinchWarp(originalImageData,ctx2, 3);
          pinchVerticalWarp(originalImageData,ctx2V, 3);
        }
    });
});