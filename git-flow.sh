#!/bin/bash
# Ejecutar dentro de la carpeta foodadmin (después de crear el repo en GitHub y hacer: git remote add origin <URL>)
git init -b main && git add . && git commit -m "chore: estructura inicial del proyecto"
git checkout -b develop && git push -u origin main develop
for f in auth products categories countries users-roles; do
  git checkout -b feature/$f develop
  echo "Trabaja aquí: commits frecuentes (feat:, fix:, style:, refactor:)"
  # git add . && git commit -m "feat: ..." && git push -u origin feature/$f
  # Luego abre un Pull Request feature/$f -> develop en GitHub y pide revisión
  git checkout develop
done
# Al terminar: git checkout -b release/1.0.0 develop
# PR release/1.0.0 -> main, y luego: git tag v1.0.0 && git push origin v1.0.0
