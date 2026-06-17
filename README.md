# 📋 Gerenciador de Tarefas

Aplicação web simples para gerenciamento de tarefas desenvolvida com HTML, CSS e JavaScript, utilizando uma API REST simulada com JSON Server.

## 🚀 Funcionalidades

- ✅ Criar novas tarefas
- ✅ Listar tarefas cadastradas
- ✅ Excluir tarefas
- ✅ Pesquisar tarefas pelo título
- ✅ Exibir data de criação
- ✅ Interface responsiva para dispositivos móveis
- ✅ Modal para cadastro de tarefas

## 🛠️ Tecnologias Utilizadas

- HTML5
- CSS3
- JavaScript
- JSON Server
- Boxicons

## 📂 Estrutura do Projeto

```bash
task-manager/
│
├── assets/
│   └── preview.png
│
├── data/
│   └── api.json
│
├── node_modules/
│
├── index.html
├── style.css
├── script.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## 📸 Preview

![Preview do Projeto](assets/preview.png)

## ⚙️ Como Executar o Projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/Brandoon001/task-manager.git
```

### 2. Entrar na pasta

```bash
cd task-manager
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Iniciar a API

```bash
npx json-server --watch data/api.json --port 3000
```

### 5. Executar o projeto

Abra o arquivo `index.html` utilizando uma extensão como:

- Live Server (VS Code)

ou simplesmente acesse:

```bash
http://127.0.0.1:5500
```

## 📡 Endpoints Utilizados

### Listar tarefas

```http
GET /tarefas
```

### Criar tarefa

```http
POST /tarefas
```

### Excluir tarefa

```http
DELETE /tarefas/:id
```

## 🌐 Demonstração

[Visualizar Projeto](https://brandoon001.github.io/task-manager)

## 🎯 Objetivo do Projeto

Este projeto foi desenvolvido para praticar:

- Manipulação do DOM
- Consumo de APIs REST
- Requisições HTTP com Fetch API
- Organização de código JavaScript
- Responsividade com CSS
- CRUD básico

## 👨‍💻 Autor

**Antonio Brandoon Costa Silva**

- GitHub: [Brandoon001](https://github.com/Brandoon001)
- LinkedIn: [Brandoon Silva](https://www.linkedin.com/in/brandoon-silva-352894215)
- Email: brandoonsilva8@gmail.com

---

## 📄 Licença

Projeto desenvolvido para fins de estudo.