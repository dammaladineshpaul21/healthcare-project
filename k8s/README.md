# Kubernetes manifests for hackathon-usecase

Placeholders in the manifests:

- `gcr.io/PROJECT_ID/...` — replace `PROJECT_ID` with your Google Cloud project id (or update manifests before applying).
- `YOUR_DOMAIN` in `ingress.yaml` — replace with your domain or remove the `host` field to use the ingress IP.

Quick apply sequence (example):

```bash
# set PROJECT_ID and TAG as needed
kubectl apply -f k8s/namespace.yaml
kubectl apply -f k8s/application-deployment.yaml
kubectl apply -f k8s/patient-deployment.yaml
kubectl apply -f k8s/order-deployment.yaml
kubectl apply -f k8s/ingress.yaml
```

Notes:
- For GKE you can use the `gce` ingress (manifest annotation uses `gce`).
- If you're using `nginx-ingress`, change the annotation to `kubernetes.io/ingress.class: "nginx"`.
- Adjust container ports in deployments if your services use different ports.
