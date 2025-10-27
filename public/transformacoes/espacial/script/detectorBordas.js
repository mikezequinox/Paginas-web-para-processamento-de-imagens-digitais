const imgDepois = document.getElementById("imgDepois")
const imgAntes = document.getElementById("imgAntes")
const ctx = imgAntes.getContext("2d",{ willReadFrequently: true })
const ctx2 = imgDepois.getContext("2d",{ willReadFrequently: true })

import { desenharImagem,pixelsCinza,desenharSistema} from "../../utils.js"

let img = new Image()
img.src = "Imagens/barbara.png" 
let originalImageData


img.onload = ()=>{
    desenharImagem(img, imgAntes, ctx, 200, 200)
    desenharImagem(img, imgDepois, ctx2,200, 200)
    
    originalImageData = ctx2.getImageData(0, 0, ctx2.canvas.width, ctx2.canvas.height)
    filtroSobel(originalImageData, ctx2)
}

function filtroSobel(imageData,ctx,pontoSelecionado){
  const width = imageData.width
  const height = imageData.height
  const grayMatrix = pixelsCinza(imageData, 'matrix')
  const dst = new Uint8ClampedArray(width * height * 4)

  const sobelX = [
    [-1, 0, 1],
    [-2, 0, 2],
    [-1, 0, 1]
  ]

  const sobelY = [
    [-1, -2, -1],
    [ 0,  0,  0],
    [ 1,  2,  1]
  ]

  let gxMatrix = Array.from({ length: height }, () => Array(width).fill(0));
  let gyMatrix = Array.from({ length: height }, () => Array(width).fill(0));
  
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      let gx = 0, gy = 0;

      for (let j = -1; j <= 1; j++) {
        for (let i = -1; i <= 1; i++) {
          const pixel = grayMatrix[y + j][x + i]
          gx += sobelX[j + 1][i + 1] * pixel
          gy += sobelY[j + 1][i + 1] * pixel
        }
      }
      gxMatrix[y][x] = gx;
      gyMatrix[y][x] = gy;

      const magnitude = Math.sqrt(gx * gx + gy * gy)
      const idx = (y * width + x) * 4

      dst[idx]     = magnitude
      dst[idx + 1] = magnitude
      dst[idx + 2] = magnitude
      dst[idx + 3] = 255
    }
  }

  ctx.putImageData(new ImageData(dst, width, height), 0, 0)

  if(pontoSelecionado){
    const [x,y] = pontoSelecionado;
    const gx = gxMatrix[y][x];
    const gy = gyMatrix[y][x];
    const magnitude = Math.sqrt(gx * gx + gy * gy);
    const angulo = Math.atan2(gy, gx);

    const comprimento = Math.min(30, magnitude / 10);
    desenharSistema(ctx, x, y, angulo, comprimento);
  }
}

imgDepois.addEventListener('click', function(event) {
    const rect = imgDepois.getBoundingClientRect()
    const linha = Math.round(Math.abs(event.clientX - rect.left))
    const coluna = Math.round(Math.abs(event.clientY - rect.top))

    const imageData = ctx2.getImageData(0, 0, ctx2.canvas.width, ctx2.canvas.height);
    filtroSobel(originalImageData, ctx2, [linha, coluna]);
});

const imagens = document.querySelectorAll('.galeria img');

imagens.forEach(img => {
    img.addEventListener('click', () => {
    const imagem = new Image();
    imagem.src = img.src;
    imagem.onload = () => {
          desenharImagem(img, imgAntes, ctx, 200, 200)
          desenharImagem(img, imgDepois, ctx2,200, 200)

          originalImageData = ctx2.getImageData(0, 0, ctx2.canvas.width, ctx2.canvas.height)
          filtroSobel(originalImageData, ctx2)
        }
    });
});