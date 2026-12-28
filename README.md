# JS Master AI

![Screenshot](docs/screenshot.png)

Plataforma local de prática de JavaScript: questões geradas por IA local, editor no navegador, verificação da resposta, dicas progressivas, material de estudo por tópico e chat de dúvidas.

Projeto pessoal de estudo. A ideia foi parar de só assistir aula e passar a resolver questão com correção e explicação, sem pagar API de IA: o modelo roda na própria máquina, via [Ollama](https://ollama.com).


## O que ele faz

- Gera questão de JavaScript por tópico e nível, com histórico para não repetir enunciado
- Editor de código no navegador e verificação da solução enviada
- Dicas progressivas antes de mostrar a resposta
- Explicação de tópico, exemplos práticos e chat de dúvidas com a IA local
- Progresso salvo no navegador (`localStorage`)

## Decisões técnicas

- **Node.js puro, sem framework e sem dependências.** Servidor HTTP próprio (`server.js`), configuração centralizada em `config.js` e front-end em um único `public/index.html`, sem build.
- **IA local via Ollama** (padrão `qwen2.5:1.5b`): custo zero de API e funciona offline depois de baixar o modelo. Respostas da IA têm cache com TTL e retry com espera.
- **Rate limit por IP** e limite de tamanho de payload e de código, para a ferramenta não travar com uso repetido.
- **Health check** em `GET /health`.

## Limites honestos

- É uma **ferramenta local de estudo**. A verificação executa o código enviado em `vm` do Node com timeout e bloqueio de módulos perigosos, mas isso **não é sandbox para internet pública**. Não faça deploy aberto sem isolamento de verdade.
- A qualidade das questões depende do modelo local; modelo pequeno erra. Confira a explicação antes de confiar.
- Sem o Ollama rodando, a página abre, mas gerar questão, dica e explicação não responde — a interface mostra o erro.

## Como rodar

Pré-requisitos: Node.js 18 ou mais novo e [Ollama](https://ollama.com) rodando com o modelo baixado.

```bash
ollama pull qwen2.5:1.5b
ollama serve        # se ainda não estiver rodando

node server.js
```

Depois abra http://localhost:3002

Para mudar porta ou modelo, copie `.env.example` para `.env` e ajuste. Nenhuma chave secreta é necessária.

## Rotas principais

| Rota | O que faz |
|---|---|
| `GET /health` | Status do servidor |
| `POST /gerar-questao` | Gera questão por tópico e nível |
| `POST /verificar` | Executa e confere a solução enviada |
| `POST /dica` | Dica progressiva da questão atual |
| `POST /estudo` | Explicação didática de um tópico |
| `POST /exemplos` | Exemplos práticos do tópico |
| `POST /perguntar` | Chat de dúvidas com a IA local |

## Testes

```bash
npm test
```

Os testes sobem o servidor em porta temporária e conferem página inicial, health check, bloqueio de acesso fora de `public/` e JSON inválido. Eles não dependem do Ollama.

## Licença

MIT. Veja [LICENSE](LICENSE).
