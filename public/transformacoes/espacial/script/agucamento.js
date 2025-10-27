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
    filtroAguçamento(ctx2)
}

function filtroAguçamento(ctx) {
  const imageData = ctx.getImageData(0, 0, ctx.canvas.width, ctx.canvas.height);
  const width = imageData.width;
  const height = imageData.height;
  const src = imageData.data;
  const dst = new Uint8ClampedArray(src.length);

  // Máscara Laplaciana (realce isotrópico)
  const kernel = [
    [0, -1, 0],
    [-1, 4, -1],
    [0, -1, 0]
  ];

  const getGray = (x, y) => {
    const i = (y * width + x) * 4;
    return (src[i] + src[i + 1] + src[i + 2]) / 3;
  };

  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      let sum = 0;
      for (let j = -1; j <= 1; j++) {
        for (let i = -1; i <= 1; i++) {
          sum += kernel[j + 1][i + 1] * getGray(x + i, y + j);
        }
      }
      const val = Math.max(0, Math.min(255, sum));
      const idx = (y * width + x) * 4;
      dst[idx] = dst[idx + 1] = dst[idx + 2] = val;
      dst[idx + 3] = 255;
    }
  }

  const output = new ImageData(dst, width, height);
  ctx.putImageData(output, 0, 0); // ✅ desenha direto no canvas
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
          filtroAguçamento(ctx2)
        }
    });
});