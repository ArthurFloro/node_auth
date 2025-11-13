const jwt = require('jsonwebtoken')
const User = require('../models/User')

const protect = async (req, res, next) => {
    let token

    // o token geralmente é enviado no header 'Authorization'
    // no formato 'Bearer <token>'
    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        try {
            // extrai o token do header
            let rawToken = req.headers.authorization.split(' ')[1];

            //limpar o token de espaços em branco
            token = rawToken.trim();

            // verificar se o token é válido
            const decoded = jwt.verify(token, process.env.JWT_SECRET)

            // adicioanr o usuario (sem a senha) ao objeto req
            // para que as rotas protegidas possam usa-lo
            req.user = await User.findById(decoded.id).select('-password')

            next() //passa paa a próxima função (a rota protegida)
        } catch (e) {
            console.error(e)
            res.status(401).json({msg: 'Não autorizado, token falhou'})
        }
    }

    if (!token) {
        res.status(401).json({msg: 'Não autorizado, sem token'})
    }
}

module.exports = {protect}