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
    rebatimento(originalImageData, ctx2)
}
function rebatimento(imageData, ctxDestino){
  const width = imageData.width
  const height = imageData.height
  const data = imageData.data

  ctxDestino.width = height
  ctxDestino.height = width

  const imageDataOut = ctxDestino.createImageData(height, width)
  const dataOut = imageDataOut.data

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4
      const newX = y
      const newY = x
      const idxOut = (newY * height + newX) * 4

      dataOut[idxOut]     = data[idx]     
      dataOut[idxOut + 1] = data[idx + 1] 
      dataOut[idxOut + 2] = data[idx + 2] 
      dataOut[idxOut + 3] = data[idx + 3] 
    }
  }

  ctxDestino.putImageData(imageDataOut, 0, 0)
}


const imagens = document.querySelectorAll('.galeria img');

imagens.forEach(img => {
    img.addEventListener('click', () => {
    const imagem = new Image();
    imagem.src = img.src;
    imagem.onload = () => {
          desenharImagem(img, imgAntes, ctx, 200, 200)
          desenharImagem(img, imgDepois, ctx2,200, 200)

          originalImageData = ctx2.getImageData(0, 0, ctx2.canvas.width, ctx2.canvas.height)
          rebatimento(originalImageData, ctx2)
        }
    });
});