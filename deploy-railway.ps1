# PowerShell script for Railway deployment
Write-Host "Preparing for Railway deployment..." -ForegroundColor Green

# Check if we're in a git repository
if (-not (Test-Path ".git")) {
    Write-Host "This is not a git repository. Initializing git..." -ForegroundColor Yellow
    git init
    git remote add origin https://github.com/LAZN14/coddd.git
}

# Add all files
Write-Host "Adding files to git..." -ForegroundColor Blue
git add .

# Commit changes
Write-Host "Creating commit..." -ForegroundColor Blue
$timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
git commit -m "Railway deployment setup $timestamp"

# Push to GitHub
Write-Host "Pushing to GitHub..." -ForegroundColor Blue
git push origin main

Write-Host "Done! Now you can deploy to Railway:" -ForegroundColor Green
Write-Host "1. Go to https://railway.app" -ForegroundColor Cyan
Write-Host "2. Create new project" -ForegroundColor Cyan
Write-Host "3. Connect GitHub repository LAZN14/coddd" -ForegroundColor Cyan
Write-Host "4. Set environment variables (see RAILWAY_DEPLOY.md)" -ForegroundColor Cyan
Write-Host "5. Deployment will start automatically!" -ForegroundColor Cyan
