# TaskChain

Gestor de tareas descentralizado con reglas de negocio en Solana.

## Ruta elegida
Proyecto propio.

## Proposito
Crear, completar y cerrar tareas en cadena. Solo se puede cerrar una tarea si ya esta completada.

## Programa
- Nombre: taskchain
- Red: Devnet
- Program ID: 11111111111111111111111111111111

## Estructura
- Anchor/Programas/Taskchain/src/lib.rs - Programa en Rust / Anchor
- Anchor/Programas/Taskchain/Cargo.toml - Dependencias
- tests/taskchain.ts - Pruebas en TypeScript

## Configuracion y ejecucion
```bash
anchor build
anchor test
solana config set --url devnet
anchor deploy --provider.cluster devnet
npm run dev
