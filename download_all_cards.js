import fs from 'fs';
import https from 'https';
import path from 'path';
import { fileURLToPath } from 'url';

// Get __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 创建tarot文件夹
const tarotFolder = path.join(__dirname, 'src', 'assets', 'tarot');
if (!fs.existsSync(tarotFolder)) {
    fs.mkdirSync(tarotFolder, { recursive: true });
    console.log(`Created tarot folder: ${tarotFolder}`);
}

// 定义塔罗牌列表
const tarotCards = [
    { name: "fool", number: "01", prompt: "The Fool Tarot card, Rider-Waite style, colorful, detailed, high quality" },
    { name: "magician", number: "02", prompt: "The Magician Tarot card, Rider-Waite style, colorful, detailed, high quality" },
    { name: "high_priestess", number: "03", prompt: "The High Priestess Tarot card, Rider-Waite style, colorful, detailed, high quality" },
    { name: "empress", number: "04", prompt: "The Empress Tarot card, Rider-Waite style, colorful, detailed, high quality" },
    { name: "emperor", number: "05", prompt: "The Emperor Tarot card, Rider-Waite style, colorful, detailed, high quality" },
    { name: "hierophant", number: "06", prompt: "The Hierophant Tarot card, Rider-Waite style, colorful, detailed, high quality" },
    { name: "lovers", number: "07", prompt: "The Lovers Tarot card, Rider-Waite style, colorful, detailed, high quality" },
    { name: "chariot", number: "08", prompt: "The Chariot Tarot card, Rider-Waite style, colorful, detailed, high quality" },
    { name: "strength", number: "09", prompt: "Strength Tarot card, Rider-Waite style, colorful, detailed, high quality" },
    { name: "hermit", number: "10", prompt: "The Hermit Tarot card, Rider-Waite style, colorful, detailed, high quality" },
    { name: "wheel_of_fortune", number: "11", prompt: "Wheel of Fortune Tarot card, Rider-Waite style, colorful, detailed, high quality" },
    { name: "justice", number: "12", prompt: "Justice Tarot card, Rider-Waite style, colorful, detailed, high quality" },
    { name: "hanged_man", number: "13", prompt: "The Hanged Man Tarot card, Rider-Waite style, colorful, detailed, high quality" },
    { name: "death", number: "14", prompt: "Death Tarot card, Rider-Waite style, colorful, detailed, high quality" },
    { name: "temperance", number: "15", prompt: "Temperance Tarot card, Rider-Waite style, colorful, detailed, high quality" },
    { name: "devil", number: "16", prompt: "The Devil Tarot card, Rider-Waite style, colorful, detailed, high quality" },
    { name: "tower", number: "17", prompt: "The Tower Tarot card, Rider-Waite style, colorful, detailed, high quality" },
    { name: "star", number: "18", prompt: "The Star Tarot card, Rider-Waite style, colorful, detailed, high quality" },
    { name: "moon", number: "19", prompt: "The Moon Tarot card, Rider-Waite style, colorful, detailed, high quality" },
    { name: "sun", number: "20", prompt: "The Sun Tarot card, Rider-Waite style, colorful, detailed, high quality" },
    { name: "judgement", number: "21", prompt: "Judgement Tarot card, Rider-Waite style, colorful, detailed, high quality" },
    { name: "world", number: "22", prompt: "The World Tarot card, Rider-Waite style, colorful, detailed, high quality" }
];

// 下载图片的函数，处理重定向
function downloadImage(url, filePath) {
    return new Promise((resolve, reject) => {
        const file = fs.createWriteStream(filePath);
        https.get(url, (response) => {
            // 处理重定向
            if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
                https.get(response.headers.location, (redirectResponse) => {
                    if (redirectResponse.statusCode === 200) {
                        redirectResponse.pipe(file);
                        file.on('finish', () => {
                            file.close();
                            resolve();
                        });
                    } else {
                        reject(new Error(`HTTP error after redirect! status: ${redirectResponse.statusCode}`));
                    }
                }).on('error', (error) => {
                    reject(error);
                });
            } else if (response.statusCode === 200) {
                response.pipe(file);
                file.on('finish', () => {
                    file.close();
                    resolve();
                });
            } else {
                reject(new Error(`HTTP error! status: ${response.statusCode}`));
            }
        }).on('error', (error) => {
            reject(error);
        });
    });
}

// 下载卡牌背面图片
async function downloadCardBack() {
    const backPrompt = "Tarot card back, Rider-Waite style, colorful, detailed, high quality";
    const encodedBackPrompt = encodeURIComponent(backPrompt);
    const url = `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=${encodedBackPrompt}&image_size=square_hd`;
    const filePath = path.join(tarotFolder, 'card_back.jpg');
    
    console.log('Downloading card back image...');
    try {
        await downloadImage(url, filePath);
        console.log('✓ Card back image downloaded successfully');
    } catch (error) {
        console.log('✗ Failed to download card back image:', error.message);
    }
}

// 下载所有卡牌图片
async function downloadAllCards() {
    await downloadCardBack();
    
    for (const card of tarotCards) {
        const encodedPrompt = encodeURIComponent(card.prompt);
        const url = `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=${encodedPrompt}&image_size=square_hd`;
        const fileName = `${card.number}_${card.name}.jpg`;
        const filePath = path.join(tarotFolder, fileName);
        
        console.log(`Downloading ${fileName}...`);
        try {
            await downloadImage(url, filePath);
            console.log(`✓ ${fileName} downloaded successfully`);
        } catch (error) {
            console.log(`✗ Failed to download ${fileName}:`, error.message);
        }
        
        // 暂停一下，避免请求过于频繁
        await new Promise(resolve => setTimeout(resolve, 1000));
    }
    
    console.log('\nDownload process completed!');
    console.log(`Check the tarot folder: ${tarotFolder}`);
}

// 开始下载
downloadAllCards();
