const app = express()
import express from "express"
import path from "path"
import { fileURLToPath } from "url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const PORT = 3000

app.use(express.static(path.join(__dirname, "public")))

app.get("/negativo", (req, res) => {
  res.sendFile(path.join(__dirname, "public","transformacoes","pontual","page","negativo.html"))
})

app.get("/limiarizacao", (req, res) => {
  res.sendFile(path.join(__dirname, "public","transformacoes","pontual","page", "limiarizacao.html"))
})

app.get("/transformacao-logaritmica", (req, res) => {
  res.sendFile(path.join(__dirname, "public","transformacoes","pontual","page", "transfLogaritmica.html"))
})

app.get("/transformacao-potencia", (req, res) => {
  res.sendFile(path.join(__dirname, "public","transformacoes","pontual","page", "transfPotencia.html"))
})

app.get("/alargamento-contraste", (req, res) => {
  res.sendFile(path.join(__dirname, "public","transformacoes","pontual","page", "alargContraste.html"))
})

app.get("/histograma", (req, res) => {
  res.sendFile(path.join(__dirname, "public","transformacoes","pontual","page", "histograma.html"))
})

app.get("/expansao-histograma", (req, res) => {
  res.sendFile(path.join(__dirname, "public","transformacoes","pontual","page", "expansHistograma.html"))
})

app.get("/equalizacao-histograma", (req, res) => {
  res.sendFile(path.join(__dirname, "public","transformacoes","pontual","page", "equalHistograma.html"))
})

app.get("/dissolve", (req, res) => {
  res.sendFile(path.join(__dirname, "public","transformacoes","pontual","page", "dissolve.html"))
})

app.get("/contraste-adaptativo", (req, res) => {
  res.sendFile(path.join(__dirname, "public","transformacoes","pontual","page", "contrasteAdapt.html"))
})

app.get("/mudanca-escala", (req, res) => {
  res.sendFile(path.join(__dirname, "public","transformacoes","espacial","page", "mudancaEscala.html"))
})

app.get("/rotacao", (req, res) => {
  res.sendFile(path.join(__dirname, "public","transformacoes","espacial","page", "rotacao.html"))
})

app.get("/pinch", (req, res) => {
  res.sendFile(path.join(__dirname, "public","transformacoes","espacial","page", "pinch.html"))
})

app.get("/rebatimento", (req, res) => {
  res.sendFile(path.join(__dirname, "public","transformacoes","espacial","page", "rebatimento.html"))
})

app.get("/cisalhamento", (req, res) => {
  res.sendFile(path.join(__dirname, "public","transformacoes","espacial","page", "cisalhamento.html"))
})

app.get("/warping-campos", (req, res) => {
  res.sendFile(path.join(__dirname, "public","transformacoes","espacial","page", "warpingCampos.html"))
})

app.get("/filtragem", (req, res) => {
  res.sendFile(path.join(__dirname, "public","transformacoes","espacial","page", "filtragem.html"))
})

app.get("/detectacao-bordas", (req, res) => {
  res.sendFile(path.join(__dirname, "public","transformacoes","espacial","page", "detectorBordas.html"))
})

app.get("/agucamento", (req, res) => {
  res.sendFile(path.join(__dirname, "public","transformacoes","espacial","page", "agucamento.html"))
})

app.get("/high-boost", (req, res) => {
  res.sendFile(path.join(__dirname, "public","transformacoes","espacial","page", "highBoost.html"))
})

app.get("/convolucao", (req, res) => {
  res.sendFile(path.join(__dirname, "public","transformacoes","espacial","page", "convolucao.html"))
})

app.get("/teste", (req, res) => {
  res.sendFile(path.join(__dirname, "public","transformacoes","pontual","page", "teste.html"))
})

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`)
})