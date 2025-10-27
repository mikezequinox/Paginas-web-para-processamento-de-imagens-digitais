const imgDepoisLinear = document.getElementById("imgDepoisLinear")
const imgDepoisNlinear = document.getElementById("imgDepoisNlinear")
const imgAntesLinear = document.getElementById("imgAntesLinear")
const imgAntesNlinear = document.getElementById("imgAntesNlinear")
const ctx = imgAntesLinear.getContext("2d",{ willReadFrequently: true })
const ctx2 = imgAntesNlinear.getContext("2d",{ willReadFrequently: true })
const ctxLinear = imgDepoisLinear.getContext("2d",{ willReadFrequently: true })
const ctxNaoLinear = imgDepoisNlinear.getContext("2d",{ willReadFrequently: true })

import { desenharImagem} from "../../utils.js"

let img = new Image()
img.src = "Imagens/barbara.png" 
let originalImageData

img.onload = ()=>{
    desenharImagem(img, imgAntesLinear, ctx, 200, 200)
    desenharImagem(img, imgDepoisNlinear, ctx2,200, 200)
    
    originalImageData = ctx.getImageData(0, 0, ctx.canvas.width, ctx.canvas.height)
    filtroMedia(ctxLinear, originalImageData, 3)
    filtroMediana(ctxNaoLinear, originalImageData, 3)
}

function filtroMedia(ctx, imageData, tamanhoJanela) {
  const width = imageData.width
  const height = imageData.height
  const pixelsOriginais = imageData.data
  const pixelsFinais = new Uint8ClampedArray(pixelsOriginais.length)
  const centro = Math.floor(tamanhoJanela / 2)
  const area = tamanhoJanela * tamanhoJanela

  for (let y = 0; y < height; y++)
  {
    for (let x = 0; x < width; x++)
    {
      let somaR = 0, somaG = 0, somaB = 0

      for (let j = -centro; j <= centro; j++) {
        for (let i = -centro; i <= centro; i++)
        {
          const nx = x + i;
          const ny = y + j;

          if (nx >= 0 && nx < width && ny >= 0 && ny < height)
          {
            const idx = (ny * width + nx) * 4
            somaR += pixelsOriginais[idx]
            somaG += pixelsOriginais[idx + 1]
            somaB += pixelsOriginais[idx + 2]
          }
        }
      }

      const pixelsFinaisIdx = (y * width + x) * 4
      pixelsFinais[pixelsFinaisIdx]     = somaR / area
      pixelsFinais[pixelsFinaisIdx + 1] = somaG / area
      pixelsFinais[pixelsFinaisIdx + 2] = somaB / area
      pixelsFinais[pixelsFinaisIdx + 3] = pixelsOriginais[pixelsFinaisIdx + 3]
    }
  }

  const imageOut = new ImageData(pixelsFinais, width, height)
  ctx.putImageData(imageOut, 0, 0)
}

function filtroMediana(ctx, imageData, tamanhoJanela) {
  const width = imageData.width
  const height = imageData.height
  const pixelsOriginais = imageData.data
  const pixelsFinais = new Uint8ClampedArray(pixelsOriginais.length)

  const centro = Math.floor(tamanhoJanela / 2)

  for(let y = 0; y < height; y++)
  {
    for(let x = 0; x < width; x++)
    {
      const vizR = [], vizG = [], vizB = []

      //VIZINHANCA
      for(let j = -centro; j <= centro; j++)
      {
        for(let i = -centro; i <= centro; i++)
        {
          //coordenada do pixel vizinho
          const nx = x + i
          const ny = y + j

          if(nx >= 0 && nx < width && ny >= 0 && ny < height)//evitar que saia da imagem
          {
            const idx = (ny * width + nx) * 4
            vizR.push(pixelsOriginais[idx])
            vizG.push(pixelsOriginais[idx + 1])
            vizB.push(pixelsOriginais[idx + 2])
          }
        }
      }
      //ordenar e pegar o valor do meio
      vizR.sort((a, b) => a - b)
      vizG.sort((a, b) => a - b)
      vizB.sort((a, b) => a - b)

      const meio = Math.floor(vizR.length / 2)
      const pixelsFinaisIdx = (y * width + x) * 4

      //mediana
      pixelsFinais[pixelsFinaisIdx]     = vizR[meio]
      pixelsFinais[pixelsFinaisIdx + 1] = vizG[meio]
      pixelsFinais[pixelsFinaisIdx + 2] = vizB[meio]
      pixelsFinais[pixelsFinaisIdx + 3] = pixelsOriginais[pixelsFinaisIdx + 3]
    }
  }

  const imageOut = new ImageData(pixelsFinais, width, height)
  ctx.putImageData(imageOut, 0, 0)
}

const sliderL = document.getElementById("sliderL")
const valorL = document.getElementById("valorL")
valorL.textContent = sliderL.value
sliderL.addEventListener("input", () => {
    valorL.textContent = sliderL.value
    filtroMedia(ctxLinear, originalImageData, parseInt(sliderL.value))
})

const sliderN = document.getElementById("sliderN")
const valorN = document.getElementById("valorN")
valorN.textContent = sliderN.value

sliderN.addEventListener("input", () => {
    valorN.textContent = sliderN.value
    filtroMediana(ctxNaoLinear, originalImageData, parseInt(sliderN.value))
})


const imagens = document.querySelectorAll('.galeria img');

imagens.forEach(img => {
    img.addEventListener('click', () => {
    const imagem = new Image();
    imagem.src = img.src;
    imagem.onload = () => {
            desenharImagem(img, imgAntesLinear, ctx, 200, 200)
            desenharImagem(img, imgDepoisNlinear, ctx2,200, 200)

            originalImageData = ctx.getImageData(0, 0, ctx.canvas.width, ctx.canvas.height)
            filtroMedia(ctxLinear, originalImageData, Number(sliderL.value))
            filtroMediana(ctxNaoLinear, originalImageData, Number(sliderN.value))
        }
    });
});
