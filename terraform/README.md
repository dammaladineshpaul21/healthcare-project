# Terraform for GKE (hackathon-usecase)

This Terraform module bootstraps a GKE cluster and can optionally apply the `k8s/` manifests in this repository.

Prerequisites

- Install `terraform` (>= 1.0)
- Install `gcloud` and `kubectl` if you plan to use the automatic apply step
- Authenticate with `gcloud auth login` and set the project with `gcloud config set project <PROJECT_ID>`

Quick start

1. From the repository root:

```bash
cd terraform
terraform init
terraform apply -var="project_id=YOUR_PROJECT_ID" -var="zone=us-central1-a" -var="region=us-central1"
```

2. After apply completes Terraform outputs a `kubeconfig_command`. Run it locally to configure `kubectl`:

```bash
# example output
gcloud container clusters get-credentials hackathon-cluster --zone us-central1-a --project YOUR_PROJECT_ID
```

3. If you didn't use the automatic apply step, apply manifests manually:

```bash
kubectl apply -f ../k8s/namespace.yaml
kubectl apply -f ../k8s/application-deployment.yaml
kubectl apply -f ../k8s/patient-deployment.yaml
kubectl apply -f ../k8s/order-deployment.yaml
kubectl apply -f ../k8s/ingress.yaml
```

Notes

- The `deploy.tf` resource uses a `local-exec` provisioner to run `gcloud` and `kubectl`. This runs on the machine where you execute `terraform` and therefore requires local `gcloud` and `kubectl`.
- Customize `variables.tf` for different machine types, node count, or region/zone.
