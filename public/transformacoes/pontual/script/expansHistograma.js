const imgDepois = document.getElementById("imgDepois");
const ctx = imgAntes.getContext("2d",{ willReadFrequently: true });
const ctxHist = document.getElementById('histograma').getContext("2d",{ willReadFrequently: true });

import { desenharImagem,niveisDeCinza,pixelsCinza } from "../../utils.js";


let img = new Image();
img.src = "Imagens/barbara.png"; 
let originalImageData;

img.onload = ()=>{
    desenharImagem(img, imgAntes, ctx, 200, 200);
    
    originalImageData = ctx.getImageData(0, 0, ctx.canvas.width, ctx.canvas.height);
    let imgData = ctx.getImageData(0, 0, ctx.canvas.width, ctx.canvas.height);
    
    const hist = histograma(imgData);
    expansaoHist(imgData,ctx,255);
    desenharHistograma(hist,ctxHist);
}

function expansaoHist(imgData,ctx,c)
{
    const imageData = ctx.createImageData(imgData.width, imgData.height);
    imageData.data.set(imgData.data);
    const pixelsCanva = imageData.data;
    const pixels = pixelsCinza(imageData,'vector')
    
    const rMin = pixels.reduce((a,b) => Math.min(a,b));
    const rMax = pixels.reduce((a,b) => Math.max(a,b));

    for(let i=0, j=0;i<pixelsCanva.length;j++,i+=4)
    {   
        let novoPixel = Math.round(((pixelsCanva[i] - rMin)/(rMax -rMin) *(c-1)))

        pixelsCanva[i] = novoPixel
        pixelsCanva[i+1] = novoPixel
        pixelsCanva[i+2] = novoPixel
    }

    ctx.putImageData(imageData, 0, 0);
}

function histograma(imgData) {
    const pixels = imgData.data;
    const hist = new Array(256).fill(0); // vetor com 256 zeros

    for (let i = 0; i < pixels.length; i += 4) {
        const r = pixels[i];
        const g = pixels[i + 1];
        const b = pixels[i + 2];
        const cinza = Math.round((r + g + b) / 3);

        hist[cinza]++;
    }

    return hist;
}

let chartInstance = null;

function desenharHistograma(hist, ctx) {
  const labels = Array.from({ length: 256 }, (_, i) => i);

  if (!chartInstance) {
    chartInstance = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [{
          label: 'Frequência de níveis de cinza',
          data: hist,
          borderWidth: 0,
          backgroundColor: 'gray'
        }]
      },
      options: {
        scales: {
          x: { title: { display: true, text: 'Níveis de Cinza' } },
          y: { title: { display: true, text: 'Número de Pixels' } }
        },
        plugins: { legend: { display: false } },
        responsive: false
      }
    });
  } else {
    chartInstance.data.datasets[0].data = hist;
    chartInstance.update();
  }
}

const slider = document.getElementById("slider");
const valor = document.getElementById("valor");

valor.textContent = slider.value;

slider.addEventListener("input", () => {
    valor.textContent = slider.value;
    expansaoHist(originalImageData,ctx,Number(slider.value));
    const imgData = ctx.getImageData(0, 0, ctx.canvas.width, ctx.canvas.height);
    const hist = histograma(imgData);
    desenharHistograma(hist,ctxHist);
});

const imagens = document.querySelectorAll('.galeria img');

imagens.forEach(img => {
    img.addEventListener('click', () => {
    const imagem = new Image();
    imagem.src = img.src;
    imagem.onload = () => {
      desenharImagem(imagem, imgAntes, ctx, 200, 200);

      originalImageData = ctx.getImageData(0, 0, ctx.canvas.width, ctx.canvas.height);
      let imgData = ctx.getImageData(0, 0, ctx.canvas.width, ctx.canvas.height);

      const hist = histograma(imgData);
      expansaoHist(imgData,ctx,255);
      desenharHistograma(hist,ctxHist);
    }
})})