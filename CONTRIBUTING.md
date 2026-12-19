# Flujo de trabajo con Git (Rama base: `develop`)

En este repositorio usamos dos ramas principales:
- **`main`**: código estable / producción (solo recibe merges desde `develop`).
- **`develop`**: rama de integración y desarrollo diario (todas las ramas de tarea salen y vuelven aquí).

---

## 0. Configuración inicial (solo una vez): crear `develop` desde `main`

Si el repositorio todavía solo tiene `main`, ejecuta esto para crear y publicar `develop`:

```bash
git checkout main
git pull origin main
git checkout -b develop
git push -u origin develop
```

> **Recomendación en GitHub:** Ve a *Settings → Branches* (o *Default branch*) y cambia la rama por defecto a `develop` (o protege `main` para evitar commits directos).

---

## 1. Flujo diario de trabajo

### A. Empezar una tarea nueva
Siempre parte desde `develop` actualizado:

```bash
git checkout develop
git pull origin develop
git checkout -b refactor/encabezado-extraer-acciones
```

### B. Hacer cambios y revisarlos
```bash
git status
git diff
```

### C. Verificar antes del commit
```bash
npx tsc -b --pretty false
npx eslint <archivos-tocados>
```

> Nota: `npm run lint` hoy puede fallar por issues viejos fuera de tu cambio; al menos valida los archivos que tocaste.

### D. Crear commit
```bash
git add <archivos-de-la-tarea>
git commit -m "refactor(encabezado): extraer acciones del encabezado"
```

Si necesitas varios pasos, haz varios commits pequeños (no uno gigante).

### E. Subir la rama
```bash
git push -u origin refactor/encabezado-extraer-acciones
```

### F. Abrir Pull Request (hacia `develop`)
- **Base:** `develop`
- **Compare:** tu rama
- **Título:** igual al commit principal
- **Descripción:** qué cambió + cómo se verificó

Con GitHub CLI (opcional):
```bash
gh pr create --base develop --head refactor/encabezado-extraer-acciones --title "refactor(encabezado): extraer acciones del encabezado" --body "## Resumen
- ...

## Verificacion
- npx tsc -b --pretty false
- npx eslint <archivos-tocados>"
```

### G. Después del merge en `develop`
```bash
git checkout develop
git pull origin develop
git branch -d refactor/encabezado-extraer-acciones
```

Luego crea una rama nueva para la siguiente tarea (no reutilices la rama vieja).

### H. Pasar cambios a `main` (release)
Cuando `develop` esté probado y estable:
- **En GitHub:** Abre un PR con **Base:** `main` y **Compare:** `develop`.
- **Con GitHub CLI (opcional):**
```bash
gh pr create --base main --head develop --title "chore(release): actualizar main desde develop"
```

---

## 2. Cambiar de rama
```bash
git branch                  # ver ramas locales
git checkout develop        # ir a develop
git checkout nombre-rama    # ir a otra rama
git checkout -b nueva-rama  # crear y cambiar
```

Si tienes cambios sin commit y quieres cambiar de rama, primero decide:
- commitearlos, o
- guardarlos temporalmente:

```bash
git stash push -m "wip-encabezado"
git checkout develop
# volver luego
git checkout refactor/encabezado-extraer-acciones
git stash pop
```

---

## 3. Borrar ramas locales y remotas
Ver ramas:
```bash
git branch
```

Borrar una rama local ya mergeada (seguro):
```bash
git branch -d refactor/encabezado-extraer-menu-movil
```

Forzar borrado local (solo si estás seguro de descartar trabajo no mergeado):
```bash
git branch -D nombre-rama
```

Borrar una rama en el remoto (GitHub):
```bash
git push origin --delete nombre-rama
```

Limpiar referencias remotas locales obsoletas:
```bash
git fetch --prune
```

---

## 4. Casos comunes

### "Me equivoqué e hice cambios en `develop` (o `main`)"
No commitees. Mueve los cambios a una rama nueva:
```bash
git checkout -b refactor/encabezado-ajuste
```
(tus cambios se van con la nueva rama)

### "Mi `develop` local no tiene los cambios del PR"
```bash
git checkout develop
git pull origin develop
```

### "Quiero actualizar mi rama con lo último de `develop`"
```bash
git checkout mi-rama
git fetch origin
git merge origin/develop
```

---

## 5. Checklist antes de abrir PR
- [ ] La rama sale de `develop` actualizado
- [ ] El PR apunta a `develop` (no a `main`)
- [ ] El nombre de rama sigue el formato
- [ ] Los commits son pequeños y en español
- [ ] `npx tsc -b --pretty false` pasa
- [ ] Revisé `git status` (no subí archivos basura/.env)
- [ ] El PR explica qué cambió y cómo probarlo