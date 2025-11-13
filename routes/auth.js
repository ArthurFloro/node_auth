const express = require("express");
const router = express.Router();
const User = require("../models/User");
const jwt = require("jsonwebtoken");

//função auxiliar para gerar o token JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "1h", // Token expira em 1 hora
  });
};

// ROTA de cadastro
// POST /api/auht/register
router.post("/register", async (req, res) => {
  const { email, password } = req.body;

  try {
    // verifica se o usuário já existe
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ msg: "Usuário já existe" });
    }

    // cria um novo usuário
    user = new User({
      email,
      password,
    });

    //salva o usuario no banco
    await user.save();

    // gerando o token JWT e retorna (opcional, pode fazer o login direto)
    const token = generateToken(user._id);
    res.status(201).json({ token });
  } catch (e) {
    console.error(e.message);
    res.status(500).send("Erro no servidor");
  }
});

// ROTA de login
// POST /api/auht/login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    // verifica se o usuário existe (e seleciona a senha que por padrão não é retornada)
    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      return res.status(400).json({ msg: "Credenciais inválidas" });
    }

    // verifica se a senha está correta
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(400).json({ msg: "Credenciais inválidas" });
    }

    // se tudo estiver ok, gera o token JWT e retorna
    const token = generateToken(user._id);
    res.status(200).json({ token });
  } catch (e) {
    console.error(e.message);
    res.status(500).send("Erro no servidor");
  }
});

module.exports = router;
