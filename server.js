import express from "express";
const app =  express();
app.use(express.json());

let alunos = [];
let novoId = 0;

app.post('/aluno', (req, res)=>{
    const {nome, turma} = req.body;
    if(!nome || !turma){ //verifica se a variável nome ou turma está nula
        return res.status(400).json({erro : "O nome e a turma precisa ser enviado."})
    }
    novoId++;
    const novoAluno = {novoId, nome, turma};
    alunos.push(novoAluno);
    return res.status(201).json(novoAluno);
});

app.get('/aluno', (req, res)=>{
    res.json(alunos);
});

app.put('/aluno', (req, res)=> {
    const id = req.params.id;
    const {nome, turma} = req.body;
    let aluno = alunos.find(x => x.id == id);
    if(!aluno) {
        return res.status(404).json({erro: "aluno não foi encontrado"})
    }
    if(!nome || !turma){ //verifica se a variável nome ou turma está nula
        return res.status(400).json({erro : "O nome e a turma precisa ser enviado."})
    }
    aluno.nome = nome;
    aluno.turma = turma;
    return res.status(200).json({update: "Aluno alterado com sucesso"});
});

app.delete('/aluno:id', (req, res)=>{
    const id = req.params.id;
    let alunoIndex = alunos.findIndex(x => x.id == id);
    if(alunoIndex == -1) {
        return res.status(404).json({erro: "aluno não foi encontrado"})
    }
    alunos.splice(alunoIndex, 1);
    return res.status(200).json({delete: "Aluno excluido com sucesso"});
});


//inicia nosso servidor
app.listen(3000, ()=>{
    console.log("Servidor rodando em http://localhost:3000");
});


