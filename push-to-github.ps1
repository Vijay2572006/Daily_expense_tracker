
$token = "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"
$owner = "Vijay2572006"
$repo = "Daily_expense_tracker"
$branch = "main"

# Step 1: Get the current tree of the repository (should be empty)
$headers = @{"Authorization" = "token $token"}
$baseUrl = "https://api.github.com/repos/$owner/$repo"

# Step 2: Create blobs for all files
function Create-Blob {
    param($filePath)
    $content = [System.IO.File]::ReadAllBytes((Resolve-Path $filePath))
    $base64 = [Convert]::ToBase64String($content)
    $body = @{
        content = $base64
        encoding = "base64"
    } | ConvertTo-Json
    $response = Invoke-RestMethod -Uri "$baseUrl/git/blobs" -Headers $headers -Method Post -Body $body -ContentType "application/json" -UseBasicParsing
    return $response.sha
}

# Step 3: Create a tree with all blobs
function Create-Tree {
    param($treeItems)
    $body = @{
        tree = $treeItems
    } | ConvertTo-Json -Depth 10
    $response = Invoke-RestMethod -Uri "$baseUrl/git/trees" -Headers $headers -Method Post -Body $body -ContentType "application/json" -UseBasicParsing
    return $response.sha
}

# Step 4: Create a commit
function Create-Commit {
    param($treeSha, $message)
    $body = @{
        message = $message
        tree = $treeSha
    } | ConvertTo-Json
    $response = Invoke-RestMethod -Uri "$baseUrl/git/commits" -Headers $headers -Method Post -Body $body -ContentType "application/json" -UseBasicParsing
    return $response.sha
}

# Step 5: Update the branch
function Update-Branch {
    param($commitSha)
    $body = @{
        sha = $commitSha
        force = $true
    } | ConvertTo-Json
    $response = Invoke-RestMethod -Uri "$baseUrl/git/refs/heads/$branch" -Headers $headers -Method Patch -Body $body -ContentType "application/json" -UseBasicParsing
    return $response
}

# Collect all files to push (excluding .git, node_modules, etc.)
$files = Get-ChildItem -Path . -Recurse -File | Where-Object { $_.FullName -notlike "*\.git*" -and $_.FullName -notlike "*\node_modules*" }
$treeItems = @()

foreach ($file in $files) {
    $relativePath = $file.FullName.Substring((Get-Location).Path.Length + 1).Replace("\", "/")
    Write-Host "Processing file: $relativePath"
    $blobSha = Create-Blob -filePath $file.FullName
    $treeItems += @{
        path = $relativePath
        mode = "100644"
        type = "blob"
        sha = $blobSha
    }
}

# Create tree
Write-Host "Creating tree..."
$treeSha = Create-Tree -treeItems $treeItems

# Create commit
Write-Host "Creating commit..."
$commitSha = Create-Commit -treeSha $treeSha -message "Initial commit: Expense tracker project"

# Update branch
Write-Host "Updating branch..."
Update-Branch -commitSha $commitSha

Write-Host "Successfully pushed to GitHub!"
