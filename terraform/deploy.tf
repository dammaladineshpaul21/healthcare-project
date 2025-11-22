// Optionally apply Kubernetes manifests from the repo after cluster creation.
// Requires: gcloud and kubectl installed locally and `gcloud` authenticated where Terraform runs.
resource "null_resource" "kubectl_apply" {
  depends_on = [google_container_node_pool.primary_nodes]

  provisioner "local-exec" {
    command = <<EOT
${replace("gcloud container clusters get-credentials ${google_container_cluster.primary.name} --zone ${var.zone} --project ${var.project_id} && kubectl apply -f ${path.module}/../k8s/namespace.yaml && kubectl apply -f ${path.module}/../k8s/ ", "\\", "\\\\")}
EOT
    interpreter = ["/bin/bash", "-c"]
  }
}
