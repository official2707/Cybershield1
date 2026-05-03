# GCP ML Model Deployment Guide

## Prerequisites

1. Google Cloud Project with billing enabled
2. GCP CLI installed (`gcloud` command)
3. Docker installed locally
4. Authentication configured: `gcloud auth login`

## Step 1: Build the Docker Image Locally

```bash
# Build the Docker image
docker build -f Dockerfile.ml -t cybershield-ml:latest .

# Test the image locally
docker run -p 8000:8000 \
  -v $(pwd)/ml/model_artifacts:/app/model_artifacts \
  -v $(pwd)/ml/uploads:/app/uploads \
  cybershield-ml:latest
```

## Step 2: Push to Google Container Registry (GCR)

### Option A: Using Google Cloud Build (Recommended)

```bash
# Set your GCP project ID
export PROJECT_ID="your-gcp-project-id"

# Build and push directly to GCR using Cloud Build
gcloud builds submit --tag gcr.io/$PROJECT_ID/cybershield-ml:latest -f Dockerfile.ml

# Or with specific configuration
gcloud builds submit \
  --tag gcr.io/$PROJECT_ID/cybershield-ml:latest \
  --substitutions _SERVICE_NAME=cybershield-ml \
  -f Dockerfile.ml
```

### Option B: Manual Build and Push

```bash
# Configure Docker authentication
gcloud auth configure-docker

# Tag the image
docker tag cybershield-ml:latest gcr.io/$PROJECT_ID/cybershield-ml:latest

# Push to GCR
docker push gcr.io/$PROJECT_ID/cybershield-ml:latest
```

## Step 3: Deploy to Cloud Run (Recommended for Stateless API)

```bash
# Deploy to Cloud Run
gcloud run deploy cybershield-ml \
  --image gcr.io/$PROJECT_ID/cybershield-ml:latest \
  --platform managed \
  --region us-central1 \
  --memory 2Gi \
  --cpu 2 \
  --timeout 3600 \
  --max-instances 10 \
  --allow-unauthenticated

# For authenticated access (recommended for production)
# Remove the --allow-unauthenticated flag above
```

## Step 4: Deploy to Google Kubernetes Engine (GKE) - Alternative

```bash
# Create a GKE cluster (if you don't have one)
gcloud container clusters create cybershield-ml-cluster \
  --num-nodes 3 \
  --machine-type n1-standard-2 \
  --region us-central1

# Get cluster credentials
gcloud container clusters get-credentials cybershield-ml-cluster --region us-central1

# Create deployment manifest
kubectl create deployment cybershield-ml \
  --image=gcr.io/$PROJECT_ID/cybershield-ml:latest \
  --replicas=3

# Expose the service
kubectl expose deployment cybershield-ml \
  --type=LoadBalancer \
  --port=80 \
  --target-port=8000
```

## Step 5: Environment Variables and Configuration

### For Cloud Run (via environment variables):

```bash
gcloud run deploy cybershield-ml \
  --image gcr.io/$PROJECT_ID/cybershield-ml:latest \
  --set-env-vars MONGODB_URI="your-mongodb-uri",DEBUG=false \
  --platform managed \
  --region us-central1
```

### For GKE (via ConfigMap):

```yaml
apiVersion: v1
kind: ConfigMap
metadata:
  name: cybershield-ml-config
data:
  MONGODB_URI: "your-mongodb-uri"
  DEBUG: "false"
---
apiVersion: apps/v1
kind: Deployment
metadata:
  name: cybershield-ml
spec:
  replicas: 3
  selector:
    matchLabels:
      app: cybershield-ml
  template:
    metadata:
      labels:
        app: cybershield-ml
    spec:
      containers:
      - name: cybershield-ml
        image: gcr.io/PROJECT_ID/cybershield-ml:latest
        ports:
        - containerPort: 8000
        envFrom:
        - configMapRef:
            name: cybershield-ml-config
        resources:
          requests:
            memory: "512Mi"
            cpu: "500m"
          limits:
            memory: "2Gi"
            cpu: "2000m"
        livenessProbe:
          httpGet:
            path: /health
            port: 8000
          initialDelaySeconds: 40
          periodSeconds: 30
```

## Step 6: Monitoring and Logging

### View Logs
```bash
# Cloud Run logs
gcloud run logs read cybershield-ml --region us-central1 --limit 50

# GKE logs
kubectl logs deployment/cybershield-ml -f
```

### Set up Cloud Monitoring
```bash
gcloud monitoring metrics-descriptors create \
  custom.googleapis.com/cybershield_ml_predictions \
  --display-name="CyberShield ML Predictions"
```

## Step 7: Update/Rollback

```bash
# Deploy new version
gcloud run deploy cybershield-ml \
  --image gcr.io/$PROJECT_ID/cybershield-ml:latest \
  --region us-central1

# Rollback to previous revision
gcloud run rollbacks create cybershield-ml --region us-central1
```

## Troubleshooting

### Check service status
```bash
gcloud run services describe cybershield-ml --region us-central1
```

### View detailed logs
```bash
gcloud logging read "resource.type=cloud_run_revision AND resource.labels.service_name=cybershield-ml" \
  --limit 50 \
  --format json
```

### Test the deployed service
```bash
SERVICE_URL=$(gcloud run services describe cybershield-ml --region us-central1 --format 'value(status.url)')
curl $SERVICE_URL/health
```

## Cost Optimization Tips

1. **Cloud Run**: Auto-scales based on demand, pay only for usage
2. **Memory**: Start with 512Mi/1Gi, scale up if needed
3. **Concurrency**: Set appropriate concurrency limits
4. **Regional deployment**: Choose region close to your users
5. **Remove unused resources**: Delete old versions and images

## Security Best Practices

1. ✅ Use private container registry (GCR)
2. ✅ Enable authentication for production deployments
3. ✅ Use IAM roles for fine-grained access control
4. ✅ Enable Cloud Audit Logs
5. ✅ Use secrets manager for sensitive data:

```bash
# Create a secret
echo -n "your-mongodb-uri" | gcloud secrets create mongodb-uri --data-file=-

# Use in Cloud Run
gcloud run deploy cybershield-ml \
  --image gcr.io/$PROJECT_ID/cybershield-ml:latest \
  --set-env-vars MONGODB_URI=/secrets/mongodb-uri \
  --secret mongodb-uri=/secrets/mongodb-uri:latest \
  --region us-central1
```

## Health Check Endpoint

The Docker image includes a health check that pings `/health` endpoint. Ensure your FastAPI app includes:

```python
@app.get("/health")
def health_check():
    return {"status": "healthy"}
```

## Notes

- The Dockerfile uses a multi-stage build for optimization
- Runs as non-root user for security
- Memory limit: 2Gi (adjustable based on model size)
- Timeout: 3600 seconds (1 hour for long-running requests)
