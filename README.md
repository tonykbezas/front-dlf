# Proyecto Ionic-React Dockerizado

Este proyecto está configurado para ejecutarse dentro de un contenedor Docker. A continuación, se detallan los pasos para construir y ejecutar el contenedor.

## Requisitos Previos

- Docker instalado.
- AWS instalado y configurado:
    AWS Access Key ID
    AWS Secret Access Key
    Default region name
    Default output format

## Instrucciones

### 1. Construir la Imagen de Docker

Para construir la imagen de Docker, navega hasta la raíz de tu proyecto y ejecuta el siguiente comando:

## Instrucciones

### 1. Construir la Imagen de Docker Local

Para construir la imagen de Docker, navega hasta la raíz de tu proyecto y ejecuta el siguiente comando:

```bash
# Build docker
docker build -t front-deleyf:1.0.1 -f deploy/dockerfile .

# Run docker
docker run -d -p 80:80 -e VITE_API_URL=http://44.199.46.112:3000 -e NODE_TLS_REJECT_UNAUTHORIZED=0 --name front-deleyf front-deleyf:1.0.1

# Remove docker container
docker rm front-deleyf

# Push docker image
docker push front-deleyf:1.0.1
```

### 2. Construir la Imagen de Docker Deploy

Para construir la imagen de Docker, navega hasta la raíz de tu proyecto y ejecuta el siguiente comando:

```bash
# Amazon Authentication 
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin 091548965793.dkr.ecr.us-east-1.amazonaws.com

# Build docker
docker build -t front-deleyf:1.0.1 -f deploy/dockerfile .

# Tag create
docker tag front-deleyf:1.0.1 091548965793.dkr.ecr.us-east-1.amazonaws.com/front-deleyf:1.0.1

# Push docker image
docker push 091548965793.dkr.ecr.us-east-1.amazonaws.com/front-deleyf:1.0.1
```

### 3. Running the app

```bash
# development
$ npm run dev

# production mode
$ npm run build
$ npm run preview
```

## Support

Deleyf Electronic Invoicing is an advanced solution for the management of electronic invoices, designed to adapt to the needs of modern companies. Our project is driven by the trust of our customers and the support of committed sponsors.

## Stay in touch

- Author - Deleyf
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Deleyf
