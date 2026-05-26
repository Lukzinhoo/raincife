# 🌧️ Raincife

Aplicativo mobile desenvolvido com Angular + Capacitor para monitoramento climático, rotas, pontos de alagamento e informações úteis para períodos de chuva em Recife.

---

# 📱 Funcionalidades

✅ Login do usuário  
✅ Cadastro de conta  
✅ Página inicial com:
- clima
- temperatura
- alerta meteorológico
- tábua de maré

✅ Página de rotas
- abrir Google Maps
- abrir Waze
- evitar trânsito

✅ Página de alagamentos
- mapa de pontos de alagamento
- integração com Google Maps

✅ Página de configurações
- salvar endereço
- salvar localização
- persistência de dados

✅ Permissão de localização no Android

✅ Conversão para APK Android

---

# 🚀 Tecnologias Utilizadas

## Front-end
- Angular
- TypeScript
- HTML5
- CSS3

## Mobile
- Capacitor
- Android Studio
- Gradle

## APIs e Recursos
- Google Maps
- Geolocalização do navegador
- LocalStorage

## Versionamento
- Git
- GitHub

---

# 📂 Estrutura do Projeto

```bash
raincife/
│
├── android/
├── public/
│   ├── home.html
│   ├── cadastro.html
│   ├── configuracoes.html
│   ├── rotas.html
│   ├── alagamentos.html
│   └── javascript.js
│
├── src/
│   └── app/
│       ├── app.html
│       ├── app.css
│       ├── app.ts
│       └── app.config.ts
│
├── package.json
├── angular.json
└── capacitor.config.ts