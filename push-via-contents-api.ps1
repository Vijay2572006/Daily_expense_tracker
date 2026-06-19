
$token = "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"
$owner = "Vijay2572006"
$repo = "Daily_expense_tracker"
$branch = "main"

$headers = @{
    "Authorization" = "token $token"
    "Accept" = "application/vnd.github.v3+json"
}
$baseUrl = "https://api.github.com/repos/$owner/$repo"

# Get all files in the repo, excluding .git, node_modules, and our scripts
$files = Get-ChildItem -Path . -Recurse -File | Where-Object {
    $_.FullName -notlike "*\.git*" -and
    $_.FullName -notlike "*\node_modules*" -and
    $_.Name -ne "push-to-github.ps1" -and
    $_.Name -ne "push-via-contents-api.ps1" -and
    $_.Name -ne "credential-helper.ps1" -and
    $_.Name -ne ".git-credentials"
}

foreach ($file in $files) {
    $relativePath = $file.FullName.Substring((Get-Location).Path.Length + 1).Replace("\", "/")
    Write-Host "Uploading $relativePath..."
    
    # Read file content and convert to base64
    $bytes = [System.IO.File]::ReadAllBytes($file.FullName)
    $content = [Convert]::ToBase64String($bytes)
    
    # Prepare request body
    $body = @{
        message = "Add $relativePath"
        content = $content
        branch = $branch
    } | ConvertTo-Json
    
    try {
        # Upload file
        $response = Invoke-RestMethod -Uri "$baseUrl/contents/$relativePath" -Headers $headers -Method Put -Body $body -ContentType "application/json" -UseBasicParsing
        Write-Host "Successfully uploaded $relativePath"
    } catch {
        Write-Host "Error uploading $relativePath : $_"
    }
}

Write-Host "All files uploaded!"
