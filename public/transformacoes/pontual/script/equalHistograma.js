const imgDepois = document.getElementById("imgDepois");
const ctxDepois = imgDepois.getContext("2d",{ willReadFrequently: true });
const imgAntes = document.getElementById("imgAntes");
const ctxAntes = imgAntes.getContext("2d",{ willReadFrequently: true });
const ctxHistDepois = document.getElementById('histogramaDepois').getContext("2d",{ willReadFrequently: true });
const ctxHistAntes = document.getElementById('histogramaAntes').getContext("2d",{ willReadFrequently: true });

import { desenharImagem} from "../../utils.js";


let img = new Image();
img.src = "Imagens/barbara.png"; 
let originalImageData;
let chartHistAntes = null;
let chartHistDepois= null;

img.onload = ()=>{
    desenharImagem(img, imgAntes, ctxAntes, 200, 200);
    desenharImagem(img, imgDepois, ctxDepois, 200, 200);
    
    originalImageData = ctxAntes.getImageData(0, 0, ctxAntes.canvas.width, ctxAntes.canvas.height);
    let imgData = ctxAntes.getImageData(0, 0, ctxAntes.canvas.width, ctxAntes.canvas.height);
    
    const hist = histograma(imgData);
    desenharHistogramaOriginal(hist,ctxHistAntes);
    const novoHist = equalizacaoHist(imgData,hist,ctxDepois,128);
    desenharHistogramaExpandido(novoHist,ctxHistDepois);
}

function equalizacaoHist(imgData,hist,ctx,L)
{
    const imageData = ctx.createImageData(imgData.width, imgData.height);
    imageData.data.set(imgData.data);

    const totalPixels = hist.reduce((a, b) => a + b, 0);
    const prob = hist.map(h => h / totalPixels);
    const cdf = [];
    prob.reduce((acum, p, i) => {
        cdf[i] = acum + p;
        return cdf[i];
    }, 0);
    const T = cdf.map(s => Math.round((L - 1) * s));
    const novoHist = new Array(256).fill(0);

    for (let i = 0; i < imageData.data.length; i += 4) {
        let r = imageData.data[i];
        let novoValor = T[r];
        imageData.data[i] = novoValor;
        imageData.data[i+1] = novoValor;
        imageData.data[i+2] = novoValor;
        novoHist[novoValor]++;
    }

    ctx.putImageData(imageData, 0, 0);
    return novoHist;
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

function desenharHistogramaOriginal(hist, ctx) {
    const labels = Array.from({ length: 256 }, (_, i) => i);

    if (!chartHistAntes) {
      chartHistAntes = new Chart(ctx, {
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
      chartHistAntes.data.datasets[0].data = hist;
      chartHistAntes.update();
    }
}

function desenharHistogramaExpandido(hist, ctx) {
  const labels = Array.from({ length: 256 }, (_, i) => i);

  if (!chartHistDepois) {
    chartHistDepois = new Chart(ctx, {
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
          x: { title: { display: true, text: 'Níveis de Cinza ' } },
          y: { title: { display: true, text: 'Número de Pixels' } }
        },
        plugins: { legend: { display: false } },
        responsive: false
      }
    });
  } else {
    chartHistDepois.data.datasets[0].data = hist;
    chartHistDepois.update();
  }
}

const slider = document.getElementById("slider");
const valor = document.getElementById("valor");

valor.textContent = slider.value;

slider.addEventListener("input", () => {
    valor.textContent = slider.value;
    const imgData = ctxAntes.getImageData(0, 0, ctxAntes.canvas.width, ctxAntes.canvas.height);
    const hist = histograma(imgData);
    const novoHist = equalizacaoHist(originalImageData,hist,ctxDepois,Number(slider.value));
    desenharHistogramaExpandido(novoHist,ctxHistDepois);
});

const imagens = document.querySelectorAll('.galeria img');

imagens.forEach(img => {
    img.addEventListener('click', () => {
    const imagem = new Image();
    imagem.src = img.src;
    imagem.onload = () => {
          desenharImagem(imagem, imgAntes, ctxAntes, 200, 200);
          desenharImagem(imagem, imgDepois, ctxDepois, 200, 200);

          originalImageData = ctxAntes.getImageData(0, 0, ctxAntes.canvas.width, ctxAntes.canvas.height);
          let imgData = ctxAntes.getImageData(0, 0, ctxAntes.canvas.width, ctxAntes.canvas.height);

          const hist = histograma(imgData);
          desenharHistogramaOriginal(hist,ctxHistAntes);
          const novoHist = equalizacaoHist(imgData,hist,ctxDepois,128);
          desenharHistogramaExpandido(novoHist,ctxHistDepois);
        };
    });
});