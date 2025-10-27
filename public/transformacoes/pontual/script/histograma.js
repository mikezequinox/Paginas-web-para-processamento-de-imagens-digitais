const imgDepois = document.getElementById("imgDepois");
const ctx = imgAntes.getContext("2d",{ willReadFrequently: true });
const ctxHist = document.getElementById('histograma').getContext("2d",{ willReadFrequently: true });

import { desenharImagem } from "../../utils.js";


let img = new Image();
img.src = "Imagens/barbara.png"; 
let originalImageData;

img.onload = ()=>{
    desenharImagem(img, imgAntes, ctx, 200, 200);
    
    originalImageData = ctx.getImageData(0, 0, ctx.canvas.width, ctx.canvas.height);
    let imgData = ctx.getImageData(0, 0, ctx.canvas.width, ctx.canvas.height);
    
    const hist = histograma(imgData);
    desenharHistograma(hist,ctxHist);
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
      desenharHistograma(hist,ctxHist);
    }
})})

let chart

function desenharHistograma(hist,ctx){
  const labels = Array.from({ length: 256 }, (_, i) => i);
  if (!chart) {
      chart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [{
          label: 'Frequência de níveis de cinza',
          data: hist,
          borderWidth: 0,
        }]
      },
      options: {
        scales: {
          x: { title: { display: true, text: 'Níveis de Cinza (0–255)' } },
          y: { title: { display: true, text: 'Número de Pixels' } }
        },
        elements: { bar: { backgroundColor: 'gray' } },
        plugins: {
          legend: { display: false }
        }
      }
      })
  } else {
    chart.data.datasets[0].data = hist;
    chart.update();
  }
}