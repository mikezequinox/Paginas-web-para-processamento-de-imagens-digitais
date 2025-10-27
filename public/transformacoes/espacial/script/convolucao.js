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
    const kernel =[
        [0, -1, 0],
        [-1, 5, -1],
        [0, -1, 0]
    ];
    convolucao(originalImageData, ctx2, kernel, 0)
}

function getChannel(x, y, channel,src,width,height) {
    const cx = Math.min(Math.max(x, 0), width - 1);
    const cy = Math.min(Math.max(y, 0), height - 1);
    
    return src[(cy * width + cx) * 4 + channel];
}

function convolucao(imageDataOriginal, ctxDestino, kernel, offset = 0)
{
  const width = imageDataOriginal.width
  const height = imageDataOriginal.height
  const pixelsOriginais = imageDataOriginal.data
  const pixelsFinais = new Uint8ClampedArray(pixelsOriginais.length)

  const kh = kernel.length
  const kw = kernel[0].length

  const halfH = Math.floor(kh / 2)
  const halfW = Math.floor(kw / 2)

  // percorre todos os pixels da imagem
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      let accR = 0, accG = 0, accB = 0;
      //aplicando kernel
      for (let j = 0; j < kh; j++) {
        for (let i = 0; i < kw; i++) {
          const wx = x + (i - halfW);
          const wy = y + (j - halfH);
          const coeff = kernel[j][i];

          accR += coeff * getChannel(wx, wy, 0,pixelsOriginais,width,height);
          accG += coeff * getChannel(wx, wy, 1,pixelsOriginais,width,height);
          accB += coeff * getChannel(wx, wy, 2,pixelsOriginais,width,height);
        }
      }

      // aplica offset e clamp nos valores
      const valR = Math.min(255, Math.max(0, Math.round(accR + offset)));
      const valG = Math.min(255, Math.max(0, Math.round(accG + offset)));
      const valB = Math.min(255, Math.max(0, Math.round(accB + offset)));

      const idx = (y * width + x) * 4;
      pixelsFinais[idx]     = valR;
      pixelsFinais[idx + 1] = valG;
      pixelsFinais[idx + 2] = valB;
      pixelsFinais[idx + 3] = pixelsOriginais[idx + 3]
    }
  }

  const imgFinal = new ImageData(pixelsFinais, width, height);
  ctxDestino.putImageData(imgFinal, 0, 0);
}

const slider = document.getElementById("slider")
const valor = document.getElementById("valor")


slider.addEventListener("input", ()=>{
    valor.textContent = slider.value
    const offset = Number(slider.value)
    const kernelInputs = document.getElementsByClassName("kernel")

    const kernel = []
    let linha = []

    for(let i = 0; i < kernelInputs.length; i++)
    {
        const value = parseInt(kernelInputs[i].value)
        linha.push(value)

        if(linha.length === 3){
            kernel.push(linha)
            linha = []
        }
    }

    convolucao(originalImageData, ctx2, kernel, offset)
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
        const kernelInputs = document.getElementsByClassName("kernel")

        const kernel = []
        let linha = []

        for(let i = 0; i < kernelInputs.length; i++)
        {
            const value = parseInt(kernelInputs[i].value)
            linha.push(value)

            if(linha.length === 3){
                kernel.push(linha)
                linha = []
            }
        }
        convolucao(originalImageData, ctx2, kernel, 0)
        }
    });
});