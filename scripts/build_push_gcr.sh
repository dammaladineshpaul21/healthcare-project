#!/usr/bin/env bash
# Simple script to build and push images to GCR. Replace PROJECT_ID accordingly.

set -euo pipefail

if [ -z "${PROJECT_ID:-}" ]; then
  echo "Usage: PROJECT_ID=your-gcp-project-id ./scripts/build_push_gcr.sh"
  exit 1
fi

TAG=${TAG:-latest}

echo "Configuring Docker authentication for gcr.io"
gcloud auth configure-docker --quiet

echo "Building and pushing application-service"
docker build -t gcr.io/${PROJECT_ID}/application-service:${TAG} ./application-service
docker push gcr.io/${PROJECT_ID}/application-service:${TAG}

echo "Building and pushing patient-service"
docker build -t gcr.io/${PROJECT_ID}/patient-service:${TAG} ./patient-service
docker push gcr.io/${PROJECT_ID}/patient-service:${TAG}

echo "Building and pushing order-service"
docker build -t gcr.io/${PROJECT_ID}/order-service:${TAG} ./order-service
docker push gcr.io/${PROJECT_ID}/order-service:${TAG}

echo "All images pushed to gcr.io/${PROJECT_ID}"
