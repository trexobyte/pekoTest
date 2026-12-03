# Convert all food images to WebP using ffmpeg
# Quality 82 = great visual quality, ~70-80% smaller files

$foodDir = "C:\Users\Lenovo\Desktop\PekoPeko\images\food"
$files = Get-ChildItem $foodDir -Include "*.png","*.jpg","*.JPG","*.jpeg" -File

$success = 0
$failed = 0

foreach ($file in $files) {
    $webpPath = Join-Path $file.DirectoryName ($file.BaseName + ".webp")
    Write-Host "Converting: $($file.Name) -> $($file.BaseName).webp" -ForegroundColor Cyan

    & ffmpeg -y -i "$($file.FullName)" -quality 82 -compression_level 6 "$webpPath" 2>&1 | Out-Null

    if ($LASTEXITCODE -eq 0 -and (Test-Path $webpPath)) {
        $origKB  = [math]::Round($file.Length / 1KB, 1)
        $webpKB  = [math]::Round((Get-Item $webpPath).Length / 1KB, 1)
        $saving  = [math]::Round((1 - $webpKB / $origKB) * 100, 1)
        Write-Host "  OK  $origKB KB -> $webpKB KB  (saved $saving%)" -ForegroundColor Green
        $success++
    } else {
        Write-Host "  FAILED: $($file.Name)" -ForegroundColor Red
        $failed++
    }
}

Write-Host ""
Write-Host "Done! $success converted, $failed failed." -ForegroundColor Yellow
