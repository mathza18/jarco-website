---
title: Formulario de contacto — migración a Web3Forms
date: 2026-05-18
status: approved
---

## Objetivo

Hacer funcionar el formulario de contacto de jarco.cl para que cada envío llegue como email a `mathzamora18@gmail.com`. Sin copia al cliente. Sin backend.

## Decisión de diseño

Reemplazar Formsubmit.co (requería activación manual desde producción) por **Web3Forms**, que funciona desde localhost y producción con solo una clave de acceso.

## Cambios en `scripts/Sections.jsx`

| Qué | Antes | Después |
|-----|-------|---------|
| Endpoint | `https://formsubmit.co/ajax/mathzamora18@gmail.com` | `https://api.web3forms.com/submit` |
| Payload | `_template`, `_captcha`, campos Formsubmit | `access_key` + campos del formulario |
| Antispam | `name="_honey"` (Formsubmit) | `name="botcheck"` (Web3Forms) |

## Payload enviado

```json
{
  "access_key": "4cd7f6d3-3037-4b7c-b86f-4f1132c9af40",
  "subject": "[JARCO] Nueva solicitud · {servicio} · {nombre}",
  "nombre": "...",
  "telefono": "...",
  "email": "...",
  "servicio": "...",
  "comuna": "...",
  "mensaje": "..."
}
```

## Respuesta esperada

`{ success: true }` → mostrar mensaje de éxito y resetear formulario.  
Cualquier error o `success: false` → mostrar mensaje de error con teléfono.

## Alcance

Un solo archivo modificado: `scripts/Sections.jsx` (constante `FORM_ENDPOINT` + función `onSubmit` + honeypot).
