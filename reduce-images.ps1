# Script to reduce images directory to ~90MB by randomly deleting files
Write-Host "Starting image reduction process..." -ForegroundColor Green

# Get all files in images directory
$files = Get-ChildItem -Path "images" -File | Where-Object { $_.Name -ne "media-manifest.json" }

# Calculate current total size
$currentSize = ($files | Measure-Object -Property Length -Sum).Sum
$currentSizeMB = [math]::Round($currentSize / 1MB, 2)
$targetSize = 90 * 1MB

Write-Host "Current size: $currentSizeMB MB" -ForegroundColor Yellow
Write-Host "Target size: 90 MB" -ForegroundColor Yellow

# Sort files by size (largest first) to prioritize keeping smaller files
$filesSorted = $files | Sort-Object Length -Descending

$filesToDelete = @()
$remainingSize = $currentSize

# Start with largest files and work our way down
foreach ($file in $filesSorted) {
    if ($remainingSize > $targetSize) {
        $filesToDelete += $file
        $remainingSize -= $file.Length
        Write-Host "Marked for deletion: $($file.Name) ($([math]::Round($file.Length/1MB,2)) MB)" -ForegroundColor Red
    } else {
        Write-Host "Keeping: $($file.Name) ($([math]::Round($file.Length/1MB,2)) MB)" -ForegroundColor Green
    }
}

$remainingSizeMB = [math]::Round($remainingSize / 1MB, 2)
Write-Host "`nAfter deletion, size will be: $remainingSizeMB MB" -ForegroundColor Cyan
Write-Host "Files to delete: $($filesToDelete.Count)" -ForegroundColor Red

# Ask for confirmation
$confirm = Read-Host "`nDo you want to proceed with deletion? (y/n)"
if ($confirm -eq "y" -or $confirm -eq "Y") {
    Write-Host "`nDeleting files..." -ForegroundColor Red
    
    foreach ($file in $filesToDelete) {
        try {
            Remove-Item $file.FullName -Force
            Write-Host "Deleted: $($file.Name)" -ForegroundColor Red
        } catch {
            Write-Host "Failed to delete: $($file.Name)" -ForegroundColor Yellow
        }
    }
    
    # Verify final size
    $finalSize = (Get-ChildItem -Path "images" -File | Measure-Object -Property Length -Sum).Sum
    $finalSizeMB = [math]::Round($finalSize / 1MB, 2)
    Write-Host "`nFinal size: $finalSizeMB MB" -ForegroundColor Green
    
} else {
    Write-Host "Deletion cancelled." -ForegroundColor Yellow
}

Write-Host "`nProcess complete!" -ForegroundColor Green
