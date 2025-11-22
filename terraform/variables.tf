variable "project_id" {
  description = "GCP project ID"
  type        = string
}

variable "region" {
  description = "GCP region to create resources in (e.g. us-central1)"
  type        = string
  default     = "us-central1"
}

variable "zone" {
  description = "GCP zone for the cluster (e.g. us-central1-a)"
  type        = string
  default     = "us-central1-a"
}

variable "cluster_name" {
  description = "Name of the GKE cluster"
  type        = string
  default     = "hackathon-cluster"
}

variable "node_count" {
  description = "Initial node count for the default node pool"
  type        = number
  default     = 2
}
