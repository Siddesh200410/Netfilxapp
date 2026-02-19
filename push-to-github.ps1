# Push Netflix UI to https://github.com/Siddesh200410/Netfilxapp.git
# Run from netflix-ui folder: .\push-to-github.ps1

Set-Location $PSScriptRoot

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Host "Git is not installed or not in PATH. Install Git from https://git-scm.com/" -ForegroundColor Red
    exit 1
}

if (-not (Test-Path .git)) {
    git init
    Write-Host "Initialized git repo." -ForegroundColor Green
}

$remote = "https://github.com/Siddesh200410/Netfilxapp.git"
$exists = git remote get-url origin 2>$null
if ($exists) {
    git remote set-url origin $remote
    Write-Host "Updated remote origin to $remote" -ForegroundColor Green
} else {
    git remote add origin $remote
    Write-Host "Added remote origin $remote" -ForegroundColor Green
}

git add .
git status
Write-Host "`nStaged files. Creating commit..." -ForegroundColor Cyan
git commit -m "Initial commit: Netflix-style React app with OMDb"
git branch -M main
Write-Host "`nPushing to GitHub. You may be asked to sign in." -ForegroundColor Cyan
git push -u origin main
