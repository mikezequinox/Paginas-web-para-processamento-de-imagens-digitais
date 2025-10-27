const imgACanva = document.getElementById("imgA");
const imgBCanva = document.getElementById("imgB");
const imgCCanva = document.getElementById("imgC");
const ctxA = imgACanva.getContext("2d",{ willReadFrequently: true });
const ctxB = imgBCanva.getContext("2d",{ willReadFrequently: true });
const ctxC = imgCCanva.getContext("2d",{ willReadFrequently: true });

const imgA2Canva = document.getElementById("imgA2");
const imgB2Canva = document.getElementById("imgB2");
const imgC2Canva = document.getElementById("imgC2");
const ctxA2 = imgA2Canva.getContext("2d",{ willReadFrequently: true });
const ctxB2 = imgB2Canva.getContext("2d",{ willReadFrequently: true });
const ctxC2 = imgC2Canva.getContext("2d",{ willReadFrequently: true });

import { desenharImagem} from "../../utils.js";

let imgA = new Image();
let imgB = new Image();
imgA.src = "imagens/barbara.png"; 
imgB.src = "imagens/fundo.jpg";

let imgDataA, imgDataB, imgDataC;
let originalImgDataC;
let imgsCarregadas = 0

imgA.onload = ()=>{
    imgsCarregadas++
    verificarCarregamento();
}
imgB.onload = ()=>{
    imgsCarregadas++
    verificarCarregamento();
}

function verificarCarregamento()
{
    if(imgsCarregadas === 2){
        desenharImagem(imgA, imgACanva, ctxA, 200, 200);
        desenharImagem(imgB, imgBCanva, ctxB, 200, 200);
        desenharImagem(imgA, imgCCanva, ctxC, 200, 200);
        imgDataA = ctxA.getImageData(0, 0, ctxA.canvas.width, ctxA.canvas.height);
        imgDataB = ctxB.getImageData(0, 0, ctxB.canvas.width, ctxB.canvas.height);
        imgDataC = ctxC.getImageData(0, 0, ctxC.canvas.width, ctxC.canvas.height);
        uniforme(imgDataA,imgDataB, ctxC,0.5);
        
        desenharImagem(imgA, imgA2Canva, ctxA2, 200, 200);
        desenharImagem(imgB, imgB2Canva, ctxB2, 200, 200);
        desenharImagem(imgA, imgC2Canva, ctxC2, 200, 200);
        let mascara = fazerMascara(ctxA2.canvas.height, ctxA2.canvas.width,1);
        imgDataA = ctxA2.getImageData(0, 0, ctxA2.canvas.width, ctxA2.canvas.height);
        imgDataB = ctxB2.getImageData(0, 0, ctxB2.canvas.width, ctxB2.canvas.height);
        naoUniforme(imgDataA,imgDataB,ctxC2,mascara);
    }
}

function uniforme(imgData,imgData2, ctxC,t){
    const pixels = imgData.data;
    const pixels2 = imgData2.data;

    for (let i = 0; i < pixels.length; i += 4) {
        const r = pixels[i];        
        const g = pixels[i + 1];
        const b = pixels[i + 2];
        const pixelCinza = (r+g+b)/ 3;
        const r2 = pixels2[i];        
        const g2 = pixels2[i + 1];
        const b2 = pixels2[i + 2];
        const pixelCinza2 = (r2+g2+b2)/ 3;

        let novoPixel = (1-t)*pixelCinza + t*pixelCinza2
        pixels[i] = novoPixel;     
        pixels[i + 1] = novoPixel; 
        pixels[i + 2] = novoPixel; 
    }

    ctxC.putImageData(imgData, 0, 0);
}

function naoUniforme(imgData,imgData2, ctx, mascara){
    const pixels = imgData.data;
    const pixels2 = imgData2.data;

    for (let i = 0; i < pixels.length; i += 4){
        const r = pixels[i];        
        const g = pixels[i + 1];
        const b = pixels[i + 2];
        const pixelCinza = (r+g+b)/ 3;
        const r2 = pixels2[i];        
        const g2 = pixels2[i + 1];
        const b2 = pixels2[i + 2];
        const pixelCinza2 = (r2+g2+b2)/ 3;
        let idx = i/4
        let novoPixel = (1-mascara[idx *4])*pixelCinza + mascara[idx *4]*pixelCinza2
        pixels[i] = novoPixel;     
        pixels[i + 1] = novoPixel; 
        pixels[i + 2] = novoPixel; 
    }

    ctx.putImageData(imgData, 0, 0);
}

function fazerMascara(altura, largura, tipo) {
    const mascara = new Float32Array(altura * largura * 4)

    for (let i = 0; i < altura; i++) {
        for (let j = 0; j < largura; j++) {
            let valor = 0

            switch(tipo)
            {
                case 1:
                    valor = (i + j) / (largura + altura - 2)
                    break
                case 2:
                    valor = j / (largura - 1)
                    break
                case 3:
                    valor = i / (altura - 1)
                    break
            }
            
            const idx = (i * largura + j) * 4

            mascara[idx] = valor
            mascara[idx + 1] = valor  
            mascara[idx + 2] = valor
            mascara[idx + 3] = 255         
        }
    }

    return mascara
}

const sliderT = document.getElementById("sliderT");
const valorT = document.getElementById("valorT");
valorT.textContent = sliderT.value;

sliderT.addEventListener("input", () => {
    valorT.textContent = sliderT.value;

    uniforme(ctxA.getImageData(0, 0, ctxA.canvas.width, ctxA.canvas.height),ctxB.getImageData(0, 0, ctxB.canvas.width, ctxB.canvas.height),ctxC, Number(sliderT.value));
});

const sliderMascara = document.getElementById("sliderMascara");
const valorMascara = document.getElementById("valorMascara");
valorMascara.textContent = sliderMascara.value;

sliderMascara.addEventListener("input", () => {
    valorMascara.textContent = sliderMascara.value;
    let mascara = fazerMascara(ctxA2.canvas.height, ctxA2.canvas.width,parseInt(sliderMascara.value));
    let imgCopyA = ctxC2.createImageData(imgDataA.width, imgDataA.height);
    imgCopyA.data.set(imgDataA.data);
    let imgCopyB = ctxC2.createImageData(imgDataB.width, imgDataB.height);
    imgCopyB.data.set(imgDataB.data);

    naoUniforme(imgCopyA,imgCopyB,ctxC2,mascara);
});


const imagens = document.querySelectorAll('.galeria img');

imagens.forEach(img => {
    img.addEventListener('click', () => {
    const imagem = new Image();
    imagem.src = img.src;
    imagem.onload = () => {
        desenharImagem(imagem, imgACanva, ctxA, 200, 200);
        desenharImagem(imgB, imgBCanva, ctxB, 200, 200);
        desenharImagem(imagem, imgCCanva, ctxC, 200, 200);
        imgDataA = ctxA.getImageData(0, 0, ctxA.canvas.width, ctxA.canvas.height);
        imgDataB = ctxB.getImageData(0, 0, ctxB.canvas.width, ctxB.canvas.height);
        imgDataC = ctxC.getImageData(0, 0, ctxC.canvas.width, ctxC.canvas.height);
        uniforme(imgDataA,imgDataB, ctxC,0.5);

        desenharImagem(imagem, imgA2Canva, ctxA2, 200, 200);
        desenharImagem(imgB, imgB2Canva, ctxB2, 200, 200);
        desenharImagem(imgA, imgC2Canva, ctxC2, 200, 200);
        let mascara = fazerMascara(ctxA2.canvas.height, ctxA2.canvas.width,1);
        imgDataA = ctxA2.getImageData(0, 0, ctxA2.canvas.width, ctxA2.canvas.height);
        imgDataB = ctxB2.getImageData(0, 0, ctxB2.canvas.width, ctxB2.canvas.height);
        naoUniforme(imgDataA,imgDataB,ctxC2,mascara);
        };
    });
});