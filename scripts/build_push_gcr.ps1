param(
  [Parameter(Mandatory=$true)]
  [string]$ProjectId,
  [string]$Tag = "latest"
)

Write-Output "Configuring Docker authentication for gcr.io"
& gcloud auth configure-docker --quiet

Write-Output "Building and pushing application-service"
docker build -t gcr.io/$ProjectId/application-service:$Tag ./application-service
docker push gcr.io/$ProjectId/application-service:$Tag

Write-Output "Building and pushing patient-service"
docker build -t gcr.io/$ProjectId/patient-service:$Tag ./patient-service
docker push gcr.io/$ProjectId/patient-service:$Tag

Write-Output "Building and pushing order-service"
docker build -t gcr.io/$ProjectId/order-service:$Tag ./order-service
docker push gcr.io/$ProjectId/order-service:$Tag

Write-Output "All images pushed to gcr.io/$ProjectId"
