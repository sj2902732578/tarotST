<template>
  <div class="tarot-app">
    <header class="app-header">
      <h1>塔罗牌占卜</h1>
      <p>探索你的内心世界</p>
    </header>
    
    <main class="app-main">
      <section class="tarot-section">
        <div class="reading">
          <h2>你的塔罗牌解读</h2>
          <div class="button-container">
            <button :class="['action-btn', { 'active': !isCardFlipped }]" @click="drawCard">抽牌</button>
            <button :class="['action-btn', { 'active': isCardFlipped }]" @click="reset">重新开始</button>
          </div>
          <div class="card-container">
            <div 
              class="card"
              :class="{ flipped: isCardFlipped }"
            >
              <div class="card-inner">
                <div class="card-back">
                  <img :src="cardBackImage" @error="loadFallbackCardBack" />
                </div>
                <div class="card-front">
                  <img :src="currentCard.localImage" :alt="currentCard.name" @error="loadFallbackImage" />
                </div>
              </div>
            </div>
          </div>
          <CardDescription v-if="isCardFlipped" :card="currentCard" />
        </div>
      </section>
    </main>
    
    <footer class="app-footer">
      <p>© 2026 塔罗牌占卜工具</p>
    </footer>
  </div>
</template>

<script>
import CardDescription from './components/CardDescription.vue'

export default {
  name: 'App',
  components: {
    CardDescription
  },
  data() {
    return {
      isCardFlipped: false,
      cardBackImage: './src/assets/tarot/card_back.jpg',
      currentCard: {
        name: '愚人',
        meaning: '新的开始，冒险，自由，纯真',
        description: '愚人代表着无忧无虑的冒险精神，象征着新的开始和对未知的探索。它鼓励我们放下恐惧，勇敢地踏上新的旅程，相信直觉和命运的指引。',
        localImage: './src/assets/tarot/01_fool.jpg',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=The%20Fool%20Tarot%20card%2C%20Rider-Waite%20style%2C%20colorful%2C%20detailed%2C%20high%20quality&image_size=square_hd'
      },
      tarotCards: [
        {
          name: '愚人',
          meaning: '新的开始，冒险，自由，纯真',
          description: '愚人代表着无忧无虑的冒险精神，象征着新的开始和对未知的探索。它鼓励我们放下恐惧，勇敢地踏上新的旅程，相信直觉和命运的指引。',
          localImage: './src/assets/tarot/01_fool.jpg',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=The%20Fool%20Tarot%20card%2C%20Rider-Waite%20style%2C%20colorful%2C%20detailed%2C%20high%20quality&image_size=square_hd'
        },
        {
          name: '魔术师',
          meaning: '创造力，技能，意志力，自信',
          description: '魔术师代表着创造力和意志力的结合，象征着我们有能力将想法转化为现实。它提醒我们要相信自己的能力，善用周围的资源，创造出我们想要的生活。',
          localImage: './src/assets/tarot/02_magician.jpg',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=The%20Magician%20Tarot%20card%2C%20Rider-Waite%20style%2C%20colorful%2C%20detailed%2C%20high%20quality&image_size=square_hd'
        },
        {
          name: '女祭司',
          meaning: '直觉，潜意识，神秘，内在知识',
          description: '女祭司代表着内在的智慧和直觉，象征着我们内心深处的知识和洞察力。它鼓励我们倾听内心的声音，相信直觉，探索潜意识的领域。',
          localImage: './src/assets/tarot/03_high_priestess.jpg',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=The%20High%20Priestess%20Tarot%20card%2C%20Rider-Waite%20style%2C%20colorful%2C%20detailed%2C%20high%20quality&image_size=square_hd'
        },
        {
          name: '皇后',
          meaning: '丰饶，母性，关系，创造',
          description: '皇后代表着丰饶和母性的力量，象征着创造力和滋养。它提醒我们要拥抱自己的女性特质，关注家庭和关系，创造一个充满爱和温馨的环境。',
          localImage: './src/assets/tarot/04_empress.jpg',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=The%20Empress%20Tarot%20card%2C%20Rider-Waite%20style%2C%20colorful%2C%20detailed%2C%20high%20quality&image_size=square_hd'
        },
        {
          name: '皇帝',
          meaning: '权威，结构，控制，领导力',
          description: '皇帝代表着权威和领导力，象征着结构和秩序。它提醒我们要承担责任，建立稳定的基础，运用智慧和力量来引导自己和他人。',
          localImage: './src/assets/tarot/05_emperor.jpg',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=The%20Emperor%20Tarot%20card%2C%20Rider-Waite%20style%2C%20colorful%2C%20detailed%2C%20high%20quality&image_size=square_hd'
        },
        {
          name: '教皇',
          meaning: '传统，指导，精神，信仰',
          description: '教皇代表着传统和精神指导，象征着信仰和价值观。它提醒我们要尊重传统，寻求智慧的指导，建立自己的信仰体系。',
          localImage: './src/assets/tarot/06_hierophant.jpg',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=The%20Hierophant%20Tarot%20card%2C%20Rider-Waite%20style%2C%20colorful%2C%20detailed%2C%20high%20quality&image_size=square_hd'
        },
        {
          name: '恋人',
          meaning: '关系，选择，和谐，爱情',
          description: '恋人代表着爱情和关系，象征着选择和和谐。它提醒我们要在关系中保持平衡，做出明智的选择，追求真正的爱情和和谐。',
          localImage: './src/assets/tarot/07_lovers.jpg',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=The%20Lovers%20Tarot%20card%2C%20Rider-Waite%20style%2C%20colorful%2C%20detailed%2C%20high%20quality&image_size=square_hd'
        },
        {
          name: '战车',
          meaning: '意志，胜利，控制，决心',
          description: '战车代表着意志和决心，象征着胜利和控制。它提醒我们要保持专注，克服障碍，运用意志力实现自己的目标。',
          localImage: './src/assets/tarot/08_chariot.jpg',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=The%20Chariot%20Tarot%20card%2C%20Rider-Waite%20style%2C%20colorful%2C%20detailed%2C%20high%20quality&image_size=square_hd'
        },
        {
          name: '力量',
          meaning: '勇气，力量，耐心，控制',
          description: '力量代表着内在的勇气和力量，象征着耐心和控制。它提醒我们要用爱和耐心来面对挑战，而不是依靠武力，真正的力量来自内心。',
          localImage: './src/assets/tarot/09_strength.jpg',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Strength%20Tarot%20card%2C%20Rider-Waite%20style%2C%20colorful%2C%20detailed%2C%20high%20quality&image_size=square_hd'
        },
        {
          name: '隐者',
          meaning: '内省，智慧，孤独，指导',
          description: '隐者代表着内省和智慧，象征着孤独和指导。它提醒我们要花时间独处，反思自己的生活，寻求内在的智慧和指导。',
          localImage: './src/assets/tarot/10_hermit.jpg',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=The%20Hermit%20Tarot%20card%2C%20Rider-Waite%20style%2C%20colorful%2C%20detailed%2C%20high%20quality&image_size=square_hd'
        },
        {
          name: '命运之轮',
          meaning: '命运，变化，循环，机会',
          description: '命运之轮代表着命运和变化，象征着循环和机会。它提醒我们生活是不断变化的，我们要接受命运的安排，抓住机会，适应变化。',
          localImage: './src/assets/tarot/11_wheel_of_fortune.jpg',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Wheel%20of%20Fortune%20Tarot%20card%2C%20Rider-Waite%20style%2C%20colorful%2C%20detailed%2C%20high%20quality&image_size=square_hd'
        },
        {
          name: '正义',
          meaning: '公平，正义，平衡，法律',
          description: '正义代表着公平和正义，象征着平衡和法律。它提醒我们要保持公正，维护平衡，遵守规则，为自己的行为负责。',
          localImage: './src/assets/tarot/12_justice.jpg',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Justice%20Tarot%20card%2C%20Rider-Waite%20style%2C%20colorful%2C%20detailed%2C%20high%20quality&image_size=square_hd'
        },
        {
          name: '倒吊人',
          meaning: '牺牲，视角，耐心， surrender',
          description: '倒吊人代表着牺牲和视角的转变，象征着耐心和 surrender。它提醒我们有时候需要换个角度看问题，学会放下，接受现状，等待时机。',
          localImage: './src/assets/tarot/13_hanged_man.jpg',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=The%20Hanged%20Man%20Tarot%20card%2C%20Rider-Waite%20style%2C%20colorful%2C%20detailed%2C%20high%20quality&image_size=square_hd'
        },
        {
          name: '死神',
          meaning: '转变，结束，重生，变革',
          description: '死神代表着转变和结束，象征着重生和变革。它提醒我们有时候需要结束旧的事物，才能迎来新的开始，死亡只是生命循环的一部分。',
          localImage: './src/assets/tarot/14_death.jpg',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Death%20Tarot%20card%2C%20Rider-Waite%20style%2C%20colorful%2C%20detailed%2C%20high%20quality&image_size=square_hd'
        },
        {
          name: '节制',
          meaning: '平衡，调和，耐心，中庸',
          description: '节制代表着平衡和调和，象征着耐心和中庸。它提醒我们要在生活中保持平衡，学会调和不同的力量，避免极端，寻求和谐。',
          localImage: './src/assets/tarot/15_temperance.jpg',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Temperance%20Tarot%20card%2C%20Rider-Waite%20style%2C%20colorful%2C%20detailed%2C%20high%20quality&image_size=square_hd'
        },
        {
          name: '恶魔',
          meaning: '诱惑，欲望，束缚，物质',
          description: '恶魔代表着诱惑和欲望，象征着束缚和物质。它提醒我们要警惕物质的诱惑，避免被欲望所束缚，保持精神的自由。',
          localImage: './src/assets/tarot/16_devil.jpg',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=The%20Devil%20Tarot%20card%2C%20Rider-Waite%20style%2C%20colorful%2C%20detailed%2C%20high%20quality&image_size=square_hd'
        },
        {
          name: '塔',
          meaning: '突然变化，崩溃，启示，释放',
          description: '塔代表着突然的变化和崩溃，象征着启示和释放。它提醒我们有时候需要经历崩溃和破坏，才能获得新的启示和自由，重建更美好的事物。',
          localImage: './src/assets/tarot/17_tower.jpg',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=The%20Tower%20Tarot%20card%2C%20Rider-Waite%20style%2C%20colorful%2C%20detailed%2C%20high%20quality&image_size=square_hd'
        },
        {
          name: '星星',
          meaning: '希望，灵感，灵性，指引',
          description: '星星代表着希望和灵感，象征着灵性和指引。它提醒我们要保持希望，跟随内心的灵感，相信宇宙的指引，追求更高的精神境界。',
          localImage: './src/assets/tarot/18_star.jpg',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=The%20Star%20Tarot%20card%2C%20Rider-Waite%20style%2C%20colorful%2C%20detailed%2C%20high%20quality&image_size=square_hd'
        },
        {
          name: '月亮',
          meaning: '潜意识，直觉，梦境，幻觉',
          description: '月亮代表着潜意识和直觉，象征着梦境和幻觉。它提醒我们要关注自己的梦境和直觉，探索潜意识的领域，区分现实和幻觉。',
          localImage: './src/assets/tarot/19_moon.jpg',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=The%20Moon%20Tarot%20card%2C%20Rider-Waite%20style%2C%20colorful%2C%20detailed%2C%20high%20quality&image_size=square_hd'
        },
        {
          name: '太阳',
          meaning: '成功，快乐，活力，真相',
          description: '太阳代表着成功和快乐，象征着活力和真相。它提醒我们要拥抱阳光，享受生活的美好，保持积极的态度，追求真相和光明。',
          localImage: './src/assets/tarot/20_sun.jpg',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=The%20Sun%20Tarot%20card%2C%20Rider-Waite%20style%2C%20colorful%2C%20detailed%2C%20high%20quality&image_size=square_hd'
        },
        {
          name: '审判',
          meaning: '审判，觉醒，重生，责任',
          description: '审判代表着审判和觉醒，象征着重生和责任。它提醒我们要对自己的行为负责，接受审判，觉醒过来，迎接新的开始。',
          localImage: './src/assets/tarot/21_judgement.jpg',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Judgement%20Tarot%20card%2C%20Rider-Waite%20style%2C%20colorful%2C%20detailed%2C%20high%20quality&image_size=square_hd'
        },
        {
          name: '世界',
          meaning: '完成，圆满，旅行，整合',
          description: '世界代表着完成和圆满，象征着旅行和整合。它提醒我们要庆祝自己的成就，完成一个阶段的任务，准备开始新的旅程，整合所有的经验和智慧。',
          localImage: './src/assets/tarot/22_world.jpg',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=The%20World%20Tarot%20card%2C%20Rider-Waite%20style%2C%20colorful%2C%20detailed%2C%20high%20quality&image_size=square_hd'
        }
      ]
    }
  },
  methods: {
    drawCard() {
      const randomIndex = Math.floor(Math.random() * this.tarotCards.length);
      this.currentCard = this.tarotCards[randomIndex];
      this.isCardFlipped = true;
    },
    reset() {
      this.isCardFlipped = false;
    },
    loadFallbackImage(event) {
      event.target.src = this.currentCard.image;
    },
    loadFallbackCardBack() {
      this.cardBackImage = 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Tarot%20card%20back%2C%20Rider-Waite%20style%2C%20colorful%2C%20detailed%2C%20high%20quality&image_size=square_hd';
    }
  }
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Arial', sans-serif;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  min-height: 100vh;
}

.tarot-app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.app-header {
  background: rgba(0, 0, 0, 0.8);
  color: white;
  text-align: center;
  padding: 2rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
}

.app-header h1 {
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
  font-weight: bold;
}

.app-header p {
  font-size: 1.2rem;
  opacity: 0.8;
}

.app-main {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 2rem;
}

.tarot-section {
  background: white;
  border-radius: 10px;
  padding: 3rem;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
  max-width: 800px;
  width: 100%;
  text-align: center;
}

.intro, .shuffled {
  padding: 2rem;
}

.intro p, .shuffled p {
  font-size: 1.2rem;
  margin-bottom: 2rem;
  color: #333;
}

.shuffle-btn, .draw-btn, .reset-btn, .action-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 1rem 2rem;
  font-size: 1.1rem;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.shuffle-btn:hover, .draw-btn:hover, .reset-btn:hover, .action-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
}

.action-btn {
  position: absolute;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.3s ease, visibility 0.3s ease;
}

.action-btn.active {
  opacity: 1;
  visibility: visible;
}

.reading h2 {
  font-size: 1.8rem;
  margin-bottom: 2rem;
  color: #333;
}

.card-container {
  display: flex;
  justify-content: center;
  gap: 2rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
}

.button-container {
  height: 80px;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 2rem;
  position: relative;
}

.card {
  width: 200px;
  height: 300px;
  perspective: 1000px;
  cursor: pointer;
  flex-shrink: 0;
}

.card-inner {
  width: 100%;
  height: 100%;
  position: relative;
  transform-style: preserve-3d;
  transition: transform 0.6s;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  border-radius: 10px;
}

.card.flipped .card-inner {
  transform: rotateY(180deg);
}

.card-front, .card-back {
  width: 100%;
  height: 100%;
  position: absolute;
  backface-visibility: hidden;
  border-radius: 10px;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
}

.card-front {
  background: white;
  transform: rotateY(180deg);
}

.card-front img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 10px;
}

.card-back {
}

.card-back img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 10px;
}



.reset-btn {
  margin-top: 2rem;
}

.app-footer {
  background: rgba(0, 0, 0, 0.8);
  color: white;
  text-align: center;
  padding: 1rem;
  margin-top: auto;
}

@media (max-width: 768px) {
  .app-header h1 {
    font-size: 2rem;
  }
  
  .tarot-section {
    padding: 2rem;
  }
  
  .card-container {
    flex-direction: column;
    align-items: center;
  }
  
  .card {
    margin-bottom: 1rem;
  }
}
</style>