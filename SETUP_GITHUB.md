# Subir esta app a GitHub y trabajarla desde Claude Code

Ejecutar **desde tu PC** (terminal de Claude Code o PowerShell), en esta carpeta.

```bash
cd "C:\Users\hnotario\cowork\Base_Core_Sersa\ranking-cobranzas-app"

# 1) Probar local primero
npm install
copy .env.example .env      # (PowerShell) y completar con los datos de la base
npm start                   # abrir http://localhost:3000

# 2) Repo git + primer commit
git init
git add -A
git commit -m "Init: app web Ranking de Cobranzas (Express + MySQL)"

# 3) Crear repo en GitHub y subir (con GitHub CLI)
gh repo create sersa-ranking-cobranzas --private --source=. --push
#  o manual:
# git remote add origin https://github.com/<TU_USUARIO>/sersa-ranking-cobranzas.git
# git branch -M main && git push -u origin main
```

## Ciclo de trabajo
Editás `server.js` / `public/index.html` / `sql/*` desde Claude Code → `git add -A` → `git commit -m "..."` → `git push`.
Corré `claude` en esta carpeta para tener el contexto de `CLAUDE.md`.

> `node_modules/` y `.env` están en `.gitignore` — no se suben.
