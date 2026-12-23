# Vite Starter Workspace

A small React development workspace for checking the Vite toolchain and hot reload.

**React · Vite**

## How it works

The entry module mounts `src/App.jsx`. The bundled screen contains Vite starter content.

## Run locally

Use Node.js 22 and npm from the repository root. Open the local URL printed by the development server.

```powershell
npm ci
npm run dev
```

## What to check

Change a heading in `src/App.jsx` and check that the browser updates without a manual reload.

## Verification

Run from the project root.

```powershell
npm run build
```

## Scope and limitations

This folder does not contain the functioning focus timer. That implementation is maintained separately with its Express API.
