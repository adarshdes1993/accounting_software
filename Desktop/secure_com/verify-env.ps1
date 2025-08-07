# PowerShell Environment Verification Script for VaultComm

Write-Host "==== VaultComm Environment Verification ====" -ForegroundColor Cyan

# 1. Check Docker containers
Write-Host "\n[1] Docker Containers Status:" -ForegroundColor Yellow
$containers = @("bootnode", "miner1", "miner2", "explorer")
$dockerRunning = $false
try {
    $dockerList = docker ps --format "table {{.Names}}`t{{.Status}}`t{{.Ports}}"
    if ($dockerList) {
        $dockerRunning = $true
        $dockerList | Out-Host
        foreach ($name in $containers) {
            if ($dockerList -notmatch $name) {
                Write-Host "  [MISSING] $name container not running" -ForegroundColor Red
            }
        }
    } else {
        Write-Host "  No running containers found." -ForegroundColor Red
    }
} catch {
    Write-Host "  Docker not installed or not running." -ForegroundColor Red
}

# 2. Check critical files
Write-Host "\n[2] Critical Files:" -ForegroundColor Yellow
$files = @(
    ".vscode/settings.json",
    "blockchain/genesis.json",
    ".gitignore"
)
foreach ($file in $files) {
    if (Test-Path $file) {
        Write-Host "  [OK] $file" -ForegroundColor Green
    } else {
        Write-Host "  [MISSING] $file" -ForegroundColor Red
    }
}

# 3. Check critical directories
Write-Host "\n[3] Critical Directories:" -ForegroundColor Yellow
$dirs = @(
    ".husky",
    ".vscode",
    "backup",
    "blockchain/bootnode",
    "blockchain/miner1",
    "blockchain/miner2"
)
foreach ($dir in $dirs) {
    if (Test-Path $dir) {
        Write-Host "  [OK] $dir" -ForegroundColor Green
    } else {
        Write-Host "  [MISSING] $dir" -ForegroundColor Red
    }
}

# 4. Check scripts
Write-Host "\n[4] Automation Scripts:" -ForegroundColor Yellow
$scripts = @(
    "init_env.sh",
    "backup.sh",
    "restore.sh"
)
foreach ($script in $scripts) {
    if (Test-Path $script) {
        Write-Host "  [OK] $script" -ForegroundColor Green
    } else {
        Write-Host "  [MISSING] $script" -ForegroundColor Red
    }
}

Write-Host "\n==== Verification Complete ====" -ForegroundColor Cyan
