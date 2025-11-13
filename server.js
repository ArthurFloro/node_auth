const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

//carregando variaveis de ambiente
dotenv.config();

const app = express();

// Middleware para o express entender JSON
app.use(express.json());

//conexao com o MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Conectando ao MongoDB"))
  .catch((e) => console.error("Erro ao conectar com o MongoDB", e));

//importando rotas
app.use("/api/auth", require("./routes/auth"));
app.use("/api/data", require("./routes/data"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Servido rodando na porta ${PORT}`));
