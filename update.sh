#!/bin/sh

set -eu

cd "$(dirname "$0")"

git pull --ff-only origin main

docker compose up --build -d

docker compose restart https config-reload

docker image prune -f