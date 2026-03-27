# Smart-Logistics : Plateforme de Gestion de Livraison

## Prérequis
- Docker et Docker Compose installés
- Mode Docker Swarm activé (`docker swarm init`)

## Compilation des images locales
Avant de lancer la stack sur Docker Swarm, il faut compiler les images des services :

1. Image du service Commandes :
```bash
cd services-commandes
docker build -t commandes-api:latest .
cd ..
```

2. Image du service Livraisons :
```bash
cd services-livraisons
docker build -t livraisons-api:latest .
cd ..
```

*Note: Parfois, Docker Swarm a besoin des images locales dans le registry local ou directement sur les nodes. Pour des tests en local (1 seul node), la compilation suffit.*

## Déploiement de la Stack

À la racine du projet, lancez :
```bash
docker stack deploy -c docker-stack.yml smart_logistics
```

## Accès aux services

- **Commandes API (REST)** : http://localhost:3000
  - GET `/orders`
  - POST `/orders`
  - DELETE `/orders/:id`
- **Livraisons API (GraphQL)** : http://localhost:4000/graphql
- **Portainer (Monitoring)** : http://localhost:9000

## Gestion et Monitoring

Pour voir l'état des services et des replicas (3 replicas par API) :
```bash
docker service ls
docker stack ps smart_logistics
```

Pour visualiser sur Portainer, ouvrez [http://localhost:9000](http://localhost:9000), créez un compte admin, et connectez-vous à l'environnement local.

## Test de résilience
1. Trouver l'ID d'un container applicatif : `docker ps | grep commandes-api`
2. Tuer le container : `docker kill <CONTAINER_ID>`
3. Vérifier avec `docker service ls` ou sur Portainer : Docker Swarm va immédiatement redémarrer un nouveau replica pour maintenir le seuil de 3.
