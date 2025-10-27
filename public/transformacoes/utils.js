
export function desenharImagem(img, canvas, ctx, maxWidth, maxHeight){
    canvas.width = maxWidth
    canvas.height = maxHeight
    
    ctx.drawImage(img, 0, 0, maxWidth, maxHeight)

    return ctx.getImageData(0, 0, maxWidth, maxHeight)
}

export function pixelsCinza(imageData,vectOrMatrix)
{
    const pixelsCanva = imageData.data
    const width = imageData.width
    const height = imageData.height
    let pixels

    if(vectOrMatrix === 'vector'){
        pixels = []

        for (let i = 0,j=0; i < pixelsCanva.length;j++, i += 4) {
            const r = pixelsCanva[i]        
            const g = pixelsCanva[i + 1]
            const b = pixelsCanva[i + 2]
            const pixelCinza = (r+g+b)/ 3

            pixels[j] = pixelCinza
        }
    }else if(vectOrMatrix === 'matrix'){
        pixels = Array.from({ length: height }, () => Array(width).fill(0))

        for(let x=0,i=0; x<height; x++){
            for(let y=0; y<width; y++){
                const r = pixelsCanva[i]        
                const g = pixelsCanva[i + 1]
                const b = pixelsCanva[i + 2]
                const pixelCinza = (r+g+b)/ 3
                
                pixels[x][y] = pixelCinza
                i+=4
            }
        }
    }

    return pixels
}

export function niveisDeCinza(imageData){
    const bitsPerPixel = imageData.data.BYTES_PER_ELEMENT * 8
    return 2 ** bitsPerPixel
}

export function desenharSistema(ctx, x, y, anguloGradiente, comprimento) {
    const anguloTangente = anguloGradiente + Math.PI / 2
    const comprimentoTangente = comprimento * 1.5
    
    ctx.save()
    
    const tx1 = x - comprimentoTangente * Math.cos(anguloTangente)
    const ty1 = y + comprimentoTangente * Math.sin(anguloTangente)
    const tx2 = x + comprimentoTangente * Math.cos(anguloTangente)
    const ty2 = y - comprimentoTangente * Math.sin(anguloTangente)
    
    ctx.beginPath()
    ctx.moveTo(tx1, ty1)
    ctx.lineTo(tx2, ty2)
    ctx.strokeStyle = '#3498db'
    ctx.lineWidth = 3
    ctx.setLineDash([8, 4])
    ctx.stroke()
    ctx.setLineDash([])
    
    // 2. Desenha o vetor gradiente (vermelho)
    const gx1 = x + comprimento * Math.cos(anguloGradiente)
    const gy1 = y - comprimento * Math.sin(anguloGradiente)
    
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.lineTo(gx1, gy1)
    ctx.strokeStyle = '#8a9f00ff'
    ctx.lineWidth = 4
    ctx.stroke()
    
    // 3. Desenha ponto central
    ctx.fillStyle = "#2ecc71"
    ctx.beginPath()
    ctx.arc(x, y, 6, 0, 2 * Math.PI)
    ctx.fill()
    ctx.strokeStyle = 'white'
    ctx.lineWidth = 2
    ctx.stroke()
    
    desenharSeta(ctx, gx1, gy1, anguloGradiente, 12, '#8a9f00ff')
  
    ctx.restore()
}

function desenharSeta(ctx, x, y, angulo, tamanho, cor) {
    ctx.strokeStyle = cor
    ctx.beginPath()

    ctx.moveTo(x, y)
    ctx.lineTo(
        x - tamanho * Math.cos(angulo - Math.PI / 6),
        y + tamanho * Math.sin(angulo - Math.PI / 6)
    )
    ctx.moveTo(x, y)
    ctx.lineTo(
        x - tamanho * Math.cos(angulo + Math.PI / 6),
        y + tamanho * Math.sin(angulo + Math.PI / 6)
    )

    ctx.stroke()
}
