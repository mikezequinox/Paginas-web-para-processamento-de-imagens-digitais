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
    rotacionarImagem(originalImageData,1)
}

function rotacionarImagem(imageData, angleDeg) {
    const angle = angleDeg * Math.PI / 180
    const cosA = Math.cos(angle)
    const sinA = Math.sin(angle)

    const width = imageData.width
    const height = imageData.height
    const src = imageData.data

    const newWidth = Math.ceil(Math.abs(width * cosA) + Math.abs(height * sinA))
    const newHeight = Math.ceil(Math.abs(width * sinA) + Math.abs(height * cosA))

    const dstCanvas = document.createElement("canvas")
    dstCanvas.width = newWidth
    dstCanvas.height = newHeight
    const dstCtx = dstCanvas.getContext("2d")
    const dstImageData = dstCtx.createImageData(newWidth, newHeight)
    const dst = dstImageData.data

    const cx = width / 2
    const cy = height / 2
    const ncx = newWidth / 2
    const ncy = newHeight / 2

    for (let y = 0; y < newHeight; y++)
    {
        for (let x = 0; x < newWidth; x++)
        {
            //mapeamento inverso
            const oldX = (x - ncx) * cosA + (y - ncy) * sinA + cx
            const oldY = -(x - ncx) * sinA + (y - ncy) * cosA + cy

            //interpolacao mais proxima
            const ix = Math.round(oldX)
            const iy = Math.round(oldY)

            //copiando os pixels
            if (ix >= 0 && ix < width && iy >= 0 && iy < height) {
                const srcIndex = (iy * width + ix) * 4
                const dstIndex = (y * newWidth + x) * 4

                dst[dstIndex] = src[srcIndex]      
                dst[dstIndex + 1] = src[srcIndex + 1]
                dst[dstIndex + 2] = src[srcIndex + 2]
                dst[dstIndex + 3] = src[srcIndex + 3]
            }
        }
    }

    return dstImageData;
}


const slider = document.getElementById("slider");
const valor = document.getElementById("valor");

valor.textContent = slider.value;

slider.addEventListener("input", () => {
    valor.textContent = slider.value;
    
    const rotacionada = rotacionarImagem(originalImageData,Number(slider.value));
    // exibe resultado
    imgDepois.width = rotacionada.width;
    imgDepois.height = rotacionada.height;
    ctx2.putImageData(rotacionada, 0, 0);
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
            rotacionarImagem(originalImageData,1)
        }
    });
});