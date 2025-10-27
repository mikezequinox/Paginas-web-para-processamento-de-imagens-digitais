const imgDepois = document.getElementById("imgDepois");
const imgAntes = document.getElementById("imgAntes");
const ctx = imgAntes.getContext("2d",{ willReadFrequently: true });
const ctx2 = imgDepois.getContext("2d",{ willReadFrequently: true });

import { desenharImagem, niveisDeCinza, pixelsCinza} from "../../utils.js";

let img = new Image();
img.src = "Imagens/barbara.png"; 
let originalImageData;


img.onload = ()=>{
    desenharImagem(img, imgAntes, ctx, 200, 200);
    desenharImagem(img, imgDepois, ctx2,200, 200);
    
    originalImageData = ctx2.getImageData(0, 0, ctx2.canvas.width, ctx2.canvas.height);
    contrasteAdaptativo(originalImageData, ctx2, 3, 1);
}

function contrasteAdaptativo(imgData, ctx, n, c) {
    const width = imgData.width;
    const height = imgData.height;
    const data = imgData.data;

    // 1️⃣ Converte a imagem para matriz de níveis de cinza
    let pixels = Array.from({ length: height }, () => Array(width).fill(0));

    for (let x = 0, i = 0; x < height; x++) {
        for (let y = 0; y < width; y++) {
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];
            pixels[x][y] = (r + g + b) / 3;
            i += 4;
        }
    }

    // 2️⃣ Aplica o contraste adaptativo local (da fórmula)
    const half = Math.floor(n / 2);
    const resultado = Array.from({ length: height }, () => Array(width).fill(0));

    for (let x = half; x < height - half; x++) {
        for (let y = half; y < width - half; y++) {
            let soma = 0;
            let somaQuadrada = 0;
            let count = 0;

            // Vizinhança n x n
            for (let dx = -half; dx <= half; dx++) {
                for (let dy = -half; dy <= half; dy++) {
                    const valor = pixels[x + dx][y + dy];
                    soma += valor;
                    somaQuadrada += valor * valor;
                    count++;
                }
            }

            const media = soma / count;
            const variancia = (somaQuadrada / count) - (media * media);
            const desvio = Math.sqrt(Math.max(variancia, 0));
            const f = pixels[x][y];
            let g;

            if (desvio !== 0) {
                g = media + (c / desvio) * (f - media);
            } else {
                g = f;
            }

            resultado[x][y] = Math.min(255, Math.max(0, g));
        }
    }

    // 3️⃣ Cria novo ImageData com os resultados
    const novaImg = ctx.createImageData(width, height);
    const outData = novaImg.data;

    for (let x = 0, i = 0; x < height; x++) {
        for (let y = 0; y < width; y++) {
            const valor = resultado[x][y];
            outData[i] = valor;     // R
            outData[i + 1] = valor; // G
            outData[i + 2] = valor; // B
            outData[i + 3] = 255;   // A
            i += 4;
        }
    }

    // 4️⃣ Desenha no canvas
    ctx.putImageData(novaImg, 0, 0);
}

function percorrerVizinhança(imageData, n) {
    const pixels = pixelsCinza(imageData.data,'matrix');
    const height = imageData.height;
    const width = imageData.width;
    const c = Math.floor(n / 2); // deslocamento para o centro da vizinhança

    for (let x = c; x < height - c; x++) {
        for (let y = c; y < width - c; y++) {
            let vizinhos = [];

            for (let dx = -c; dx <= c; dx++) {//percorrendo os vizinhos
                for (let dy = -c; dy <= c; dy++) {
                    vizinhos.push(pixels[x + dx][y + dy]);
                }
            }

            const media = vizinhos.reduce((a, b) => a + b, 0) / vizinhos.length;

            pixels[x][y] = media;
        }
    }

    return pixels;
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
    contrasteAdaptativo(originalImageData,ctx2,Number(slider.value),Number(slider2.value));
});

slider2.addEventListener("input", () => {
    valor.textContent = slider.value;
    valor2.textContent = slider2.value;
    contrasteAdaptativo(originalImageData,ctx2,Number(slider.value),Number(slider2.value));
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
            contrasteAdaptativo(originalImageData, ctx2, 3, 1);
        };
    });
});