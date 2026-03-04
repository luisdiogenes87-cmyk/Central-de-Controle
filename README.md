# Central de Controle - Engenharia (Full Stack)

Este projeto é a evolução do Dashboard Front-end (Command Center) para uma aplicação **Full-Stack**, integrando **Node.js, Express e SQLite** para que as atividades não se percam quando o usuário fecha o navegador.

## Estrutura do Projeto
- `server.js`: Servidor e API do Backend rodando em Node.js e gerenciando o banco de dados.
- `database.sqlite`: Arquivo de banco de dados gerado automaticamente que guarda as atividades de maneira persistente.
- `public/index.html`: A Interface UI/Frontend do projeto modificada para dialogar com o Backend através da `Fetch API`.

## 🛠 Como rodar localmente no seu computador

1. **Requisitos**: Tenha o [Node.js](https://nodejs.org/) instalado.
2. Abra o terminal na pasta deste projeto (`Central-de-Controle`).
3. Instale as dependências executando:
   ```bash
   npm install
   ```
4. Inicie o servidor executando:
   ```bash
   npm start
   ```
   *O console avisará que o servidor está rodando na porta 3000.*

5. Abra o navegador e acesse: [http://localhost:3000](http://localhost:3000)

## 🚀 Como hospedar gratuitamente na nuvem (usando Render)

Para que toda sua equipe possa ver o sistema (e não só o seu computador), você pode hospedar de graça. Usaremos o [Render.com](https://render.com) como exemplo:

### Passo 1: Enviar o código para o GitHub
Se você clonou este repositório, faça commit e envie (push) suas modificações de volta para sua conta do GitHub:
```bash
git add .
git commit -m "Transformação Full-Stack finalizada"
git push
```

### Passo 2: Criar a Hospedagem no Render
1. Crie uma conta no [Render](https://render.com/).
2. No Dashboard do Render, clique no botão **New +** e escolha **Web Service**.
3. Conecte com a sua conta do GitHub e selecione o repositório **Central-de-Controle**.
4. Configure os parâmetros do Web Service:
   - **Name**: `bdt-command-center` (ou o que preferir)
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: `Free` (Gratuito)

### Passo 3: Criar um Disco Rígido para o SQLite (Importante!)
Se usar o plano gratuito, o banco de dados `database.sqlite` em SQLite pode ser apagado toda vez que o Render reinicia a máquina.
Para que isso não aconteça, você precisa configurar um "[Disk](https://render.com/docs/disks)". *(Nota: Discos podem ter custo em contas gratuitas após o trial, verifique no Render)*.

Outra alternativa se não houver Discos gratuitos, é alterar o `server.js` depois no futuro para usar o [Supabase](https://supabase.com/) ou MongoDB.

5. Clique em **Create Web Service**. 
6. Espere carregar. Uma URL pública será mostrada (ex: `https://bdt-command-center.onrender.com`). Acesse e envie para sua equipe!
