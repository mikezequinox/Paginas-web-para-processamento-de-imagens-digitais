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
  const linhas = [
    [[50, 50], [200, 50], [60, 80], [210, 90]],
    [[50, 150], [200, 150], [40, 130], [190, 140]]
  ]

  warpCampos(originalImageData, ctx2, linhas, 0.001, 2, 0)
}

function warpCampos(imageData, ctxDestino, linhas, a, b, c) {
  const width = imageData.width
  const height = imageData.height
  const data = imageData.data

  ctxDestino.width = width
  ctxDestino.height = height
  const output = ctxDestino.createImageData(width, height)
  const outData = output.data

  for(let y = 0; y < height; y++)
  {
    for(let x = 0; x < width; x++)
    {
      let numerador = [0, 0]
      let denominador = 0

      for(let linha of linhas)
      {
        const [P, Q, Pp, Qp] = linha
        const PQ = [Q[0] - P[0], Q[1] - P[1]]
        const PQp = [Qp[0] - Pp[0], Qp[1] - Pp[1]]
        const comprimento = Math.hypot(PQ[0], PQ[1])
        if (comprimento === 0) continue

        const X = [x, y]
        const PX = [X[0] - P[0], X[1] - P[1]]

        const u = (PX[0] * PQ[0] + PX[1] * PQ[1]) / (comprimento * comprimento)
        const v = (PX[0] * (-PQ[1]) + PX[1] * PQ[0]) / comprimento

        //ponto 
        const Xp = [
          Pp[0] + u * PQp[0] + (v * (-PQp[1])) / comprimento,
          Pp[1] + u * PQp[1] + (v * PQp[0]) / comprimento
        ]

        let distancia
        if (u < 0) 
          distancia = Math.hypot(X[0] - P[0], X[1] - P[1])
        else if (u > 1)
          distancia = Math.hypot(X[0] - Q[0], X[1] - Q[1])
        else 
          distancia = Math.abs(v)

        const peso = Math.pow(Math.pow(comprimento, c) / (a + distancia), b)

        numerador[0] += Xp[0] * peso
        numerador[1] += Xp[1] * peso
        denominador += peso
      }

      // posicao final ponderada
      const Xfinal = denominador === 0 ? [x, y] : [numerador[0] / denominador, numerador[1] / denominador]

      //interpolacao do vizinho mais próximo
      const ix = Math.round(Xfinal[0])
      const iy = Math.round(Xfinal[1])

      const idxOut = (y * width + x) * 4

      if (ix >= 0 && ix < width && iy >= 0 && iy < height) {
        const idxIn = (iy * width + ix) * 4
        outData[idxOut]     = data[idxIn]
        outData[idxOut + 1] = data[idxIn + 1]
        outData[idxOut + 2] = data[idxIn + 2]
        outData[idxOut + 3] = data[idxIn + 3]
      }
    }
  }
  ctxDestino.putImageData(output, 0, 0)
}

let linhas = [];

document.getElementById("salvarLinha").addEventListener("click", () => {
    const P  = [Number(pX.value),  Number(pY.value)];
    const Q  = [Number(qX.value),  Number(qY.value)];
    const Pp = [Number(pXp.value), Number(pYp.value)];
    const Qp = [Number(qXp.value), Number(qYp.value)];
    const a = document.getElementById("a");
    const b = document.getElementById("b");
    const p = document.getElementById("c");

    linhas.push([P, Q, Pp, Qp]);
    warpCampos(originalImageData, ctx2, linhas, Number(a.value),Number(b.value), Number(p.value)) 
});

document.getElementById("resetarImagem").addEventListener("click", () => {
    desenharImagem(img, imgDepois, ctx2,200, 200);
});

let a = document.getElementById("a");
let b = document.getElementById("b");
let p = document.getElementById("c");

const imagens = document.querySelectorAll('.galeria img');

imagens.forEach(img => {
    img.addEventListener('click', () => {
    const imagem = new Image();
    imagem.src = img.src;
    imagem.onload = () => {
          desenharImagem(imagem, imgAntes, ctx, 200, 200)
          desenharImagem(imagem, imgDepois, ctx2,200, 200)

          originalImageData = ctx2.getImageData(0, 0, ctx2.canvas.width, ctx2.canvas.height)
          const linhas = [
          [[50, 50], [200, 50], [60, 80], [210, 90]],
          [[50, 150], [200, 150], [40, 130], [190, 140]]
          ]

          warpCampos(originalImageData, ctx2, linhas, 0.001, 2, 0)
        }
    });
});