const imgDepois = document.getElementById("imgDepois")
const imgAntes = document.getElementById("imgAntes")
const ctx = imgAntes.getContext("2d",{ willReadFrequently: true })
const ctx2 = imgDepois.getContext("2d",{ willReadFrequently: true })

import { desenharImagem} from "../../utils.js"

let imgInicial = new Image()
imgInicial.src = "Imagens/barbara.png" 


imgInicial.onload = ()=>{
    desenharImagem(imgInicial, imgAntes, ctx, 200, 200)
    desenharImagem(imgInicial, imgDepois, ctx2,200, 200)
    
    zoom(ctx2, 1, ctx2.canvas.width / 2, ctx2.canvas.height / 2)
}
function zoom(ctx, factor, centerX, centerY) {
    if(factor === 0)
        return
    
    const width = ctx.canvas.width
    const height = ctx.canvas.height
    const imageData = ctx.getImageData(0, 0, width, height)
    const newWidth = Math.round(width * factor)
    const newHeight = Math.round(height * factor)

    const tempCanvas = document.createElement("canvas")
    tempCanvas.width = newWidth
    tempCanvas.height = newHeight
    const tempCtx = tempCanvas.getContext("2d")

    // Cria um ImageData temporário para escalar pixels manualmente
    const tempImageData = tempCtx.createImageData(newWidth, newHeight)
    const data = imageData.data
    const dataOut = tempImageData.data

    for (let y = 0; y < newHeight; y++) {
        for (let x = 0; x < newWidth; x++) {
            // Mapeamento inverso: pega pixel correspondente do original
            const origX = Math.floor(x / factor)
            const origY = Math.floor(y / factor)
            const idxOrig = (origY * width + origX) * 4
            const idxOut = (y * newWidth + x) * 4

            dataOut[idxOut] = data[idxOrig]       // R
            dataOut[idxOut + 1] = data[idxOrig + 1] // G
            dataOut[idxOut + 2] = data[idxOrig + 2] // B
            dataOut[idxOut + 3] = data[idxOrig + 3] // A
        }
    }

    tempCtx.putImageData(tempImageData, 0, 0)

    // Limpa o canvas original
    ctx.clearRect(0, 0, width, height)

    // Calcula deslocamento para centralizar no ponto de foco
    const offsetX = centerX - centerX * factor
    const offsetY = centerY - centerY * factor

    // Desenha a versão escalada de volta no canvas original
    ctx.drawImage(tempCanvas, offsetX, offsetY, newWidth, newHeight)
}

const slider = document.getElementById("slider")
const valor = document.getElementById("valor")
valor.textContent = slider.value

slider.addEventListener("input", () => {
    valor.textContent = slider.value
    const scaleFactor = parseFloat(slider.value)
    zoom(ctx2, scaleFactor, ctx2.canvas.width / 2, ctx2.canvas.height / 2)
})

const resetarImagem = document.getElementById('resetarImagem')

resetarImagem.addEventListener('click',()=>{
    desenharImagem(imgInicial, imgDepois, ctx2,200, 200)
})

const imagens = document.querySelectorAll('.galeria img');

imagens.forEach(img => {
    img.addEventListener('click', () => {
    const imagem = new Image();
    imagem.src = img.src;
    imagem.onload = () => {
            imgInicial = imagem
            desenharImagem(imagem, imgAntes, ctx, 200, 200)
            desenharImagem(imagem, imgDepois, ctx2,200, 200)

            zoom(ctx2, 1, ctx2.canvas.width / 2, ctx2.canvas.height / 2)
        }
    });
});