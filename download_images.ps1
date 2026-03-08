# 下载塔罗牌图片到本地文件夹

# 创建tarot文件夹
$tarotFolder = "./src/assets/tarot"
if (-not (Test-Path $tarotFolder)) {
    New-Item -ItemType Directory -Path $tarotFolder -Force
    Write-Host "创建了tarot文件夹: $tarotFolder"
}

# 下载卡牌背面图片
Write-Host "下载卡牌背面图片..."
try {
    Invoke-WebRequest -Uri "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Tarot%20card%20back%2C%20Rider-Waite%20style%2C%20colorful%2C%20detailed%2C%20high%20quality&image_size=square_hd" -OutFile "$tarotFolder\card_back.jpg"
    Write-Host "✓ 卡牌背面图片下载成功"
} catch {
    Write-Host "✗ 卡牌背面图片下载失败"
}

# 下载愚人牌
Write-Host "下载愚人牌..."
try {
    Invoke-WebRequest -Uri "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=The%20Fool%20Tarot%20card%2C%20Rider-Waite%20style%2C%20colorful%2C%20detailed%2C%20high%20quality&image_size=square_hd" -OutFile "$tarotFolder\01_fool.jpg"
    Write-Host "✓ 愚人牌下载成功"
} catch {
    Write-Host "✗ 愚人牌下载失败"
}

# 下载魔术师牌
Write-Host "下载魔术师牌..."
try {
    Invoke-WebRequest -Uri "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=The%20Magician%20Tarot%20card%2C%20Rider-Waite%20style%2C%20colorful%2C%20detailed%2C%20high%20quality&image_size=square_hd" -OutFile "$tarotFolder\02_magician.jpg"
    Write-Host "✓ 魔术师牌下载成功"
} catch {
    Write-Host "✗ 魔术师牌下载失败"
}

Write-Host "下载完成！请检查 $tarotFolder 文件夹"
