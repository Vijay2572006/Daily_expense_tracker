
$token = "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"
$owner = "Vijay2572006"
$repo = "Daily_expense_tracker"
$branch = "main"

$headers = @{
    "Authorization" = "token $token"
    "Accept" = "application/vnd.github.v3+json"
}
$baseUrl = "https://api.github.com/repos/$owner/$repo"

Write-Host "Step 1: Creating blobs for all files..."

# Collect all files, excluding git, node_modules, and scripts
$files = Get-ChildItem -Path . -Recurse -File | Where-Object {
    $_.FullName -notlike "*\.git*" -and
    $_.FullName -notlike "*\node_modules*" -and
    $_.Name -ne "push-to-github.ps1" -and
    $_.Name -ne "push-via-contents-api.ps1" -and
    $_.Name -ne "git-db-api.ps1" -and
    $_.Name -ne "credential-helper.ps1" -and
    $_.Name -ne ".git-credentials" -and
    $_.Name -ne "data/xpense.db" # Skip the locked database file
}

$treeItems = @()
foreach ($file in $files) {
    $relativePath = $file.FullName.Substring((Get-Location).Path.Length + 1).Replace("\", "/")
    Write-Host "Processing file: $relativePath"
    
    # Create blob
    $bytes = [System.IO.File]::ReadAllBytes($file.FullName)
    $base64 = [Convert]::ToBase64String($bytes)
    $blobBody = @{
        content = $base64
        encoding = "base64"
    } | ConvertTo-Json
    try {
        $blobResponse = Invoke-RestMethod -Uri "$baseUrl/git/blobs" -Headers $headers -Method Post -Body $blobBody -ContentType "application/json" -UseBasicParsing
        $treeItems += @{
            path = $relativePath
            mode = "100644"
            type = "blob"
            sha = $blobResponse.sha
        }
    } catch {
        Write-Host "Error creating blob for $relativePath : $_"
    }
}

Write-Host "Step 2: Creating tree..."
$treeBody = @{
    tree = $treeItems
} | ConvertTo-Json -Depth 10
try {
    $treeResponse = Invoke-RestMethod -Uri "$baseUrl/git/trees" -Headers $headers -Method Post -Body $treeBody -ContentType "application/json" -UseBasicParsing
    $treeSha = $treeResponse.sha
    Write-Host "Tree created with SHA: $treeSha"
} catch {
    Write-Host "Error creating tree : $_"
    exit 1
}

Write-Host "Step 3: Creating commit..."
$commitBody = @{
    message = "Initial commit: Expense tracker project"
    tree = $treeSha
} | ConvertTo-Json
try {
    $commitResponse = Invoke-RestMethod -Uri "$baseUrl/git/commits" -Headers $headers -Method Post -Body $commitBody -ContentType "application/json" -UseBasicParsing
    $commitSha = $commitResponse.sha
    Write-Host "Commit created with SHA: $commitSha"
} catch {
    Write-Host "Error creating commit : $_"
    exit 1
}

Write-Host "Step 4: Updating branch reference..."
$refBody = @{
    sha = $commitSha
    force = $true
} | ConvertTo-Json
try {
    $refResponse = Invoke-RestMethod -Uri "$baseUrl/git/refs/heads/$branch" -Headers $headers -Method Patch -Body $refBody -ContentType "application/json" -UseBasicParsing
    Write-Host "Successfully updated branch $branch!"
} catch {
    Write-Host "Error updating branch : $_"
    # If the branch doesn't exist, create it
    try {
        Write-Host "Attempting to create branch..."
        $refBody = @{
            ref = "refs/heads/$branch"
            sha = $commitSha
        } | ConvertTo-Json
        $refResponse = Invoke-RestMethod -Uri "$baseUrl/git/refs" -Headers $headers -Method Post -Body $refBody -ContentType "application/json" -UseBasicParsing
        Write-Host "Successfully created branch $branch!"
    } catch {
        Write-Host "Error creating branch : $_"
        exit 1
    }
}

Write-Host "All steps completed! Project pushed to GitHub!"
