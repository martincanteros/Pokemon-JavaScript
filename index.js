import express from 'express';
import mongoose from 'mongoose';
import Pokemon from './models/Pokemon.js';

const app = express();
app.use(express.json());

mongoose.connect("mongodb://Martin:1234@ac-bn89igl-shard-00-00.msxpeol.mongodb.net:27017,ac-bn89igl-shard-00-01.msxpeol.mongodb.net:27017,ac-bn89igl-shard-00-02.msxpeol.mongodb.net:27017/?ssl=true&replicaSet=atlas-umdgfe-shard-0&authSource=admin&retryWrites=true&w=majority")
    .then(() => console.log('Conectado ao Banco de Dados'))
    .catch((error) => console.error('Erro ao conectar ao Banco de Dados:', error));

app.post('/pokemons', async (req, res) => {
    const novoPokemon = await Pokemon.create(req.body);
    return res.json(novoPokemon);
});

app.get('/pokemons', async (req, res) => {
    const pokemons = await Pokemon.find();
    return res.json(pokemons);
});

app.get('/pokemons/:nome', async (req, res) => {
    const pokemon = await Pokemon.findOne({ nome: req.params.nome });
    return res.json(pokemon);
});

app.put('/pokemons/:nome', async (req, res) => {
    const pokemonAtualizado = await Pokemon.findOneAndUpdate({ nome: req.params.nome }, req.body, { new: true });
    return res.json(pokemonAtualizado);
});

app.delete('/pokemons/:nome', async (req, res) => {
    await Pokemon.findOneAndDelete({ nome: req.params.nome });
    return res.json({ mensagem: 'Pokemon deletado com sucesso!' });
});

app.listen(5500, () => console.log('Servidor rodando na porta 5500'));
