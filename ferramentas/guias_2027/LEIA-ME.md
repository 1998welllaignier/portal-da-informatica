# 📘 Guias do professor de 2027 (10/12/2026, conversa 📘 Guias 2027, Mutirão trilha B)

O guia é **planejamento e correção** (cronograma, BNCC, tempo da aula, missões com o 🌎 Onde eu uso isso? e o gabarito
completo, avaliação, revisão, recuperação, 👣 Trilha). A condução da aula fica no Roteiro do professor (Tela da aula).
O **gabarito da prova não entra** no guia (fica no painel, 👁️ Mostrar gabarito, e no Drive).

Ele é **gerado da apostila que está no portal**, para nunca ficar diferente dela. Mudou a apostila? Gere de novo.

## Como gerar
```bash
node ferramentas/aula-simulada/servidor.js &                                   # sobe o portal em http://localhost:8790
NODE_PATH=/opt/npm-tools/node_modules node ferramentas/guias_2027/ler_portal.js 1   # lê as 4 séries do 1º bimestre → /tmp/guias/dados-1bim.json
node ferramentas/guias_2027/prova.js 1                                         # conta o banco da prova → /tmp/guias/prova-1.json
python3 ferramentas/guias_2027/gerar_guia.py 1                                 # um .docx por série em /tmp/guias/ (ou: gerar_guia.py 1 6 7)
```
O upload para o doc não lê arquivos em /tmp: copie os `.docx` para a pasta de trabalho antes. Depois, cada `.docx` é importado num doc do Claude (Docs), um por série e bimestre. Os `.docx` não vão para o repositório.

## Os docs (Claude Docs, do professor)
| Bimestre | 6º | 7º | 8º | 9º |
|---|---|---|---|---|
| 1º | https://claude.ai/artifact/PwWhgWxioBQt8BnBbdsHmi | https://claude.ai/artifact/WPKBeAb78XN1gYYkdZxx5j | https://claude.ai/artifact/J3HTZX98dxsSktaikHsEKx | https://claude.ai/artifact/1KcDrVogvZn5XViCDGQ1QX |
| 2º | https://claude.ai/artifact/PkJFzQZJwSL6UkjzjUphVr | https://claude.ai/artifact/UhHCXJgrqYGnHNfZciiTCB | https://claude.ai/artifact/5uyUFqe9M9i7BDxAZzSqXp | https://claude.ai/artifact/KebpMurvLYyhyma7A7U6Aa |
| 3º | https://claude.ai/artifact/Gj9yNYcAhLRKeQwSnkSUL8 | https://claude.ai/artifact/DPFKVe9jpAYWNnUvPqyhNd | https://claude.ai/artifact/HSLf43NYNzDDt92e8h7ZPp | https://claude.ai/artifact/VW7yQJWUHj1CttkGJUKpfY |
| 4º | https://claude.ai/artifact/P8QSre75TygqpjuVcd4GkV | https://claude.ai/artifact/WhH3pqkMmuPKdGnQx7o2qb | https://claude.ai/artifact/H7CmA7aYGRGkjHXARYBPr9 | https://claude.ai/artifact/VWTTAuunNdkDJpefm6BieZ |

## O que o gerador confere sozinho
- Missões, objetivos, BNCC (do roteiro), palavras do 📖, 🌎 Onde eu uso isso? e as respostas vêm do próprio portal (as mesmas da Tela da aula).
- Tamanho da leitura guiada (palavras do 💡 Para começar na fonte) e vídeo de cada missão (`P.videosMissao`).
- Avisa quando o **tema** escrito na tabela “Como usar esta apostila” não é o **eixo** da habilidade da BNCC escolhida.
