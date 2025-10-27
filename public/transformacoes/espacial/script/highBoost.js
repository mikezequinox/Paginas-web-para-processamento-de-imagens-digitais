const imgDepois = document.getElementById("imgDepois")
const imgAntes = document.getElementById("imgAntes")
const ctx = imgAntes.getContext("2d",{ willReadFrequently: true })
const ctx2 = imgDepois.getContext("2d",{ willReadFrequently: true })

import { desenharImagem, pixelsCinza} from "../../utils.js"

let img = new Image()
img.src = "Imagens/barbara.png" 
let originalImageData


img.onload = ()=>{
    desenharImagem(img, imgAntes, ctx, 200, 200)
    desenharImagem(img, imgDepois, ctx2,200, 200)
    
    originalImageData = ctx2.getImageData(0, 0, ctx2.canvas.width, ctx2.canvas.height)
    filtroHighBoost(originalImageData,ctx2, 1.5)
}

function filtroHighBoost(imageDataOriginal, ctxDestino, A)
{
  const width = imageDataOriginal.width
  const height = imageDataOriginal.height
  const gray = pixelsCinza(imageDataOriginal, "matrix")

  const kernel=[
    [1, 1, 1],
    [1, 1, 1],
    [1, 1, 1]
  ]
  const kernelSum = 9
  const blur = Array.from({ length: height }, () => Array(width).fill(0))

  for (let y = 1; y < height - 1; y++)
  {
    for (let x = 1; x < width - 1; x++)
    {
      let soma = 0
      //vizinhanca
      for (let j = -1; j <= 1; j++)
      {
        for (let i = -1; i <= 1; i++)
        {
          soma += kernel[j + 1][i + 1] * gray[y + j][x + i]
        }
      }
      blur[y][x] = soma / kernelSum
    }
  }

  const pixelsFinais = new Uint8ClampedArray(width * height * 4)

  for (let y = 0; y < height; y++)
  {
    for (let x = 0; x < width; x++)
    {
      //Calculo do filtro high boost
      const g = A * gray[y][x] - blur[y][x]
      const val = Math.max(0, Math.min(255, g))

      const idx = (y * width + x) * 4
      pixelsFinais[idx] = pixelsFinais[idx + 1] = pixelsFinais[idx + 2] = val
      pixelsFinais[idx + 3] = 255
    }
  }

  const imgFinal = new ImageData(pixelsFinais, width, height)
  ctxDestino.putImageData(imgFinal, 0, 0)
}

const slider = document.getElementById("slider")
const valor = document.getElementById("valor")

slider.addEventListener("input", ()=>{
    valor.textContent = slider.value;
    filtroHighBoost(originalImageData,ctx2, Number(slider.value))
})

const imagens = document.querySelectorAll('.galeria img');

imagens.forEach(img => {
    img.addEventListener('click', () => {
    const imagem = new Image();
    imagem.src = img.src;
    imagem.onload = () => {
          desenharImagem(imagem, imgAntes, ctx, 200, 200)
          desenharImagem(imagem, imgDepois, ctx2,200, 200)

          originalImageData = ctx2.getImageData(0, 0, ctx2.canvas.width, ctx2.canvas.height)
          filtroHighBoost(originalImageData,ctx2, Number(slider.value))
        }
    });
});
