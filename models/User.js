const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')

const UserSchema = new mongoose.Schema({
    email: {
        type: String, 
        required: [true, 'Por favor, informe um email'], 
        unique: true, 
        match: [
            /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
            'Por favor, informe um email válido'
        ]
    }, 
    password: {
        type: String,
        required: [true, 'Por favor, informe uma senha'], 
        minlenght: 6,
        select: false // Não retorna a senha em buscas por padrão
    }
})

// Middleware (pre-save hook) para criptografar a senha ANTES de salvar
UserSchema.pre('save', async function (next) {
    // 'this' se refere ao documento (usuário) que está sendo salvo
    if (!this.isModified('password')) {
        next() // se a senha nao mudou, pula para o proximo middleware
    }

    // Gera o "salt" (fator de aleatoriedade) e faz o hash da senha
    const salt = await bcrypt.genSalt(10)
    this.password = await bcrypt.hash(this.password, salt)
    next()
})

// Método para comparar a senha informada no login com a senha no banco
UserSchema.methods.matchPassword = async function (enteredPassword) {
    // 'this.password' é a senha criptografada no banco
    return await bcrypt.compare(enteredPassword, this.password)
}

module.exports = mongoose.model('User', UserSchema)



