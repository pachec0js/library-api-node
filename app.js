import express from 'express'
import LivroRotas from './routes/livroRotas.js' 
import authRotas from './routes/authRotas.js'
import cors from 'cors'
const app = express()
const port = 3200;


app.use(cors())
app.use(express.json())

app.use('/livros', LivroRotas);
app.use('/auth', authRotas)

app.get('/', (req,res) =>{
    res.status(200).send("API de biblioteca")
})
app.options('/', (req,res)=>{
    res.setHeader('Allow', 'GET, OPTIONS');
    res.status(204).send();
})

app.use((req,res) =>{
    res.status(404).json({mensagem: 'Rota não encontrada'})
})

app.listen(port , ()=>{
    console.log(`Servidor rodando na porta http://localhost:${port}`)
})