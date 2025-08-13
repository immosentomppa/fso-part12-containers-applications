FROM node:20 AS build-stage 

WORKDIR /usr/src/app

COPY --chown=node:node . .
ENV VITE_BACKEND_URL=http://localhost:8080/api
USER root


RUN npm ci

RUN npm run build

# test stage
FROM node:20 AS test-stage

WORKDIR /usr/src/app

COPY --chown=node:node . .
ENV VITE_BACKEND_URL=http://localhost:8080/api

USER root

RUN npm ci

RUN npm run test

RUN npm run build


# This is a new stage, everything before this is gone, except for the files that we want to COPY
FROM nginx:1.25-alpine AS production-stage
ENV VITE_BACKEND_URL=http://localhost:8080/api
# COPY the directory dist from the build-stage to /usr/share/nginx/html
# The target location here was found from the Docker hub page
COPY --from=test-stage /usr/src/app/dist /usr/share/nginx/html