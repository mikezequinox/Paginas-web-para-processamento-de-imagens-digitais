const imgDepois = document.getElementById("imgDepois")
const imgAntes = document.getElementById("imgAntes")
const ctx = imgAntes.getContext("2d",{ willReadFrequently: true })
const ctx2 = imgDepois.getContext("2d",{ willReadFrequently: true })

import { desenharImagem} from "../../utils.js"

let img = new Image()
img.src = "Imagens/barbara.png" 
let originalImageData


img.onload = ()=>{
    desenharImagem(img, imgAntes, ctx, 200, 200)
    desenharImagem(img, imgDepois, ctx2,200, 200)
    
    originalImageData = ctx2.getImageData(0, 0, ctx2.canvas.width, ctx2.canvas.height)
    cisalhar(originalImageData, ctx2, 0.0, 0.0)
}

function cisalhar(imageData, ctxDestino, kx, ky) {
  const canvasDestino = ctxDestino.canvas
  const newWidth = canvasDestino.width
  const newHeight = canvasDestino.height
  const imageDataOut = ctxDestino.createImageData(newWidth, newHeight)
  const dataOut = imageDataOut.data

  for (let newY = 0; newY < newHeight; newY++)
  {
    for (let newX = 0; newX < newWidth; newX++)
    {
      const oldX = newX - kx * newY
      const oldY = newY - ky * newX

      const ix = Math.round(oldX)
      const iy = Math.round(oldY)

      if (ix >= 0 && ix < canvasDestino.width && iy >= 0 && iy < canvasDestino.height)
      {
        const srcIdx = (iy * canvasDestino.width + ix) * 4
        const dstIdx = (newY * newWidth + newX) * 4

        dataOut[dstIdx]     = imageData.data[srcIdx]
        dataOut[dstIdx + 1] = imageData.data[srcIdx + 1]
        dataOut[dstIdx + 2] = imageData.data[srcIdx + 2]
        dataOut[dstIdx + 3] = imageData.data[srcIdx + 3]
      }
    }
  }

  ctxDestino.putImageData(imageDataOut, 0, 0)
}

const sliderH = document.getElementById("sliderH")
const valorH = document.getElementById("valorH")
valorH.textContent = sliderH.value
sliderH.addEventListener("input", () => {
    valorH.textContent = sliderH.value
    cisalhar(originalImageData, ctx2,parseFloat(sliderH.value), 0.0)
})

const sliderV = document.getElementById("sliderV")
const valorV = document.getElementById("valorV")
valorV.textContent = sliderV.value

sliderV.addEventListener("input", () => {
    valorV.textContent = sliderV.value
    cisalhar(originalImageData, ctx2, 0.0, parseFloat(sliderV.value))
})

const imagens = document.querySelectorAll('.galeria img');

imagens.forEach(img => {
    img.addEventListener('click', () => {
    const imagem = new Image();
    imagem.src = img.src;
    imagem.onload = () => {
          desenharImagem(img, imgAntes, ctx, 200, 200)
          desenharImagem(img, imgDepois, ctx2,200, 200)

          originalImageData = ctx2.getImageData(0, 0, ctx2.canvas.width, ctx2.canvas.height)
          cisalhar(originalImageData, ctx2, parseFloat(sliderH.value), parseFloat(sliderV.value))
        }
    });
});