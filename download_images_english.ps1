# Download tarot card images to local folder

# Create tarot folder
$tarotFolder = "./src/assets/tarot"
if (-not (Test-Path $tarotFolder)) {
    New-Item -ItemType Directory -Path $tarotFolder -Force
    Write-Host "Created tarot folder: $tarotFolder"
}

# Download card back image
Write-Host "Downloading card back image..."
try {
    Invoke-WebRequest -Uri "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Tarot%20card%20back%2C%20Rider-Waite%20style%2C%20colorful%2C%20detailed%2C%20high%20quality&image_size=square_hd" -OutFile "$tarotFolder\card_back.jpg"
    Write-Host "✓ Card back image downloaded successfully"
} catch {
    Write-Host "✗ Failed to download card back image"
}

# Download The Fool card
Write-Host "Downloading The Fool card..."
try {
    Invoke-WebRequest -Uri "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=The%20Fool%20Tarot%20card%2C%20Rider-Waite%20style%2C%20colorful%2C%20detailed%2C%20high%20quality&image_size=square_hd" -OutFile "$tarotFolder\01_fool.jpg"
    Write-Host "✓ The Fool card downloaded successfully"
} catch {
    Write-Host "✗ Failed to download The Fool card"
}

# Download The Magician card
Write-Host "Downloading The Magician card..."
try {
    Invoke-WebRequest -Uri "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=The%20Magician%20Tarot%20card%2C%20Rider-Waite%20style%2C%20colorful%2C%20detailed%2C%20high%20quality&image_size=square_hd" -OutFile "$tarotFolder\02_magician.jpg"
    Write-Host "✓ The Magician card downloaded successfully"
} catch {
    Write-Host "✗ Failed to download The Magician card"
}

Write-Host "Download completed! Please check the $tarotFolder folder"
