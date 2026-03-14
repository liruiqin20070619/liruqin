;(function () {
  // 产品数据
  const productsData = {
    xiaomi17series: {
      name: "小米 17 系列",
      slogan: "小尺寸旗舰 背屏创新",
      heroGradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      products: {
        xiaomi17: {
          name: "小米 17",
          price: "4499 元起",
          image: "xiaomi17.jpg",
          slogan: "徕卡光学 Summilux 高速镜头",
          specs: {
            "处理器": "第五代骁龙 8 至尊版 (Snapdragon 8 Elite Gen 5)",
            "制程工艺": "3nm",
            "CPU架构": "1×X5 Prime 4.6GHz + 5×A720 Performance + 2×A520 Efficiency",
            "GPU": "Adreno 830",
            "屏幕尺寸": "6.3英寸",
            "屏幕类型": "CrystalRes OLED 直屏",
            "分辨率": "2656 × 1200 (460 ppi)",
            "峰值亮度": "3200 nits",
            "刷新率": "1-144Hz LTPO",
            "触控采样率": "最高480Hz",
            "色域": "DCI-P3",
            "色彩深度": "12bit (680亿色)",
            "调光": "1920Hz PWM调光",
            "屏幕玻璃": "Xiaomi Shield Glass",
            "内存": "12GB / 16GB LPDDR5X 8533Mbps",
            "存储": "256GB / 512GB / 1TB UFS 4.1",
            "后置主摄": "5000万像素 光影猎人 900 (f/1.62, OIS, 23mm)",
            "后置长焦": "5000万像素 浮动长焦 (f/2.0, OIS, 60mm, 3X)",
            "后置超广角": "5000万像素 (f/2.2, 115°, 14mm)",
            "前置相机": "3200万像素 (f/2.0)",
            "视频拍摄": "8K@30fps, 4K@60/120fps, Dolby Vision HDR",
            "电池容量": "7000mAh小米金沙江电池",
            "有线充电": "100W 小米澎湃快充",
            "无线充电": "50W 小米澎湃无线快充",
            "反向充电": "支持无线反向充电",
            "机身尺寸": "151.1 × 71.8 × 8.06mm",
            "机身重量": "191g",
            "机身材质": "金属中框 + 玻璃后盖",
            "指纹识别": "超声波屏下指纹",
            "面部识别": "AI面部解锁",
            "NFC": "支持",
            "红外遥控": "支持",
            "立体声": "立体声双扬声器 + 4麦克风阵列",
            "音频认证": "Hi-Res & Hi-Res Audio Wireless, Dolby Atmos",
            "马达": "X轴线性马达",
            "防水防尘": "IP68",
            "Wi-Fi": "Wi-Fi 7 (802.11be)",
            "蓝牙": "蓝牙6.0",
            "定位": "GPS(L1+L5)/北斗/GLONASS/Galileo/QZSS/NavIC",
            "5G网络": "SA/NSA双模5G",
            "操作系统": "小米澎湃OS 3 (Xiaomi HyperOS 3)"
          },
          quickSpecs: {
            screen: "6.3\" 1.5K 144Hz",
            camera: "徕卡三摄 50MP",
            battery: "7000mAh + 100W"
          }
        },
        xiaomi17pro: {
          name: "小米 17 Pro",
          price: "5299 元起",
          image: "xiaomi17pro.jpg",
          slogan: "先进背屏形态 创新科技",
          specs: {
            "处理器": "第五代骁龙 8 至尊版 (Snapdragon 8 Elite Gen 5)",
            "制程工艺": "3nm",
            "CPU架构": "1×X5 Prime 4.6GHz + 5×A720 Performance + 2×A520 Efficiency",
            "GPU": "Adreno 830",
            "屏幕尺寸": "6.3英寸",
            "屏幕类型": "CrystalRes OLED 全等深微曲屏",
            "分辨率": "2656 × 1200 (460 ppi)",
            "峰值亮度": "3200 nits",
            "刷新率": "1-144Hz LTPO",
            "触控采样率": "最高480Hz",
            "色域": "DCI-P3",
            "色彩深度": "12bit (680亿色)",
            "调光": "1920Hz PWM调光",
            "屏幕玻璃": "Xiaomi Shield Glass",
            "背屏": "2.66英寸AMOLED 副屏",
            "内存": "12GB / 16GB LPDDR5X 8533Mbps",
            "存储": "256GB / 512GB / 1TB UFS 4.1",
            "后置主摄": "5000万像素 光影猎人 950L (f/1.6, OIS, 23mm, 1/1.3\")",
            "后置潜望长焦": "5000万像素 GN8 (f/2.5, OIS, 120mm, 5X光学变焦)",
            "后置浮动长焦": "5000万像素 (f/1.8, OIS, 70mm)",
            "后置超广角": "5000万像素 (f/2.2, 115°)",
            "前置相机": "3200万像素 (f/2.0)",
            "视频拍摄": "8K@30fps, 4K@60/120fps, 10-bit Dolby Vision HDR",
            "电池容量": "5500mAh小米金沙江电池",
            "有线充电": "90W 小米澎湃快充",
            "无线充电": "80W 小米澎湃无线快充",
            "反向充电": "支持无线反向充电",
            "机身尺寸": "151.08 × 71.8 × 8.0mm",
            "机身重量": "192g",
            "机身材质": "金属中框 + 玻璃后盖",
            "指纹识别": "超声波屏下指纹",
            "面部识别": "AI面部解锁",
            "NFC": "支持",
            "红外遥控": "支持",
            "立体声": "立体声双扬声器 + 4麦克风阵列",
            "音频认证": "Hi-Res & Hi-Res Audio Wireless, Dolby Atmos",
            "马达": "X轴线性马达",
            "防水防尘": "IP68",
            "Wi-Fi": "Wi-Fi 7 (802.11be)",
            "蓝牙": "蓝牙6.0",
            "定位": "GPS(L1+L5)/北斗/GLONASS/Galileo/QZSS/NavIC",
            "5G网络": "SA/NSA双模5G",
            "特色功能": "妙享背屏",
            "操作系统": "小米澎湃OS 3 (Xiaomi HyperOS 3)"
          },
          quickSpecs: {
            screen: "6.3\" 1.5K 144Hz",
            camera: "徕卡四摄 50MP",
            battery: "5500mAh + 90W"
          }
        },
        xiaomi17ultra: {
          name: "小米 17 Pro Max",
          price: "6499 元起",
          image: "xiaomi17pro.jpg",
          slogan: "大屏旗舰 影像巅峰",
          specs: {
            "处理器": "第五代骁龙 8 至尊版 (Snapdragon 8 Elite Gen 5)",
            "制程工艺": "3nm",
            "CPU架构": "1×X5 Prime 4.6GHz + 5×A720 Performance + 2×A520 Efficiency",
            "GPU": "Adreno 830",
            "屏幕尺寸": "6.9英寸",
            "屏幕类型": "CrystalRes OLED 超级阳光屏",
            "分辨率": "3200 × 1440 (510 ppi)",
            "峰值亮度": "3500 nits",
            "刷新率": "1-144Hz LTPO",
            "触控采样率": "最高480Hz",
            "色域": "DCI-P3",
            "色彩深度": "12bit (680亿色)",
            "调光": "1920Hz PWM调光",
            "屏幕玻璃": "Xiaomi Shield Glass 2.0",
            "背屏": "2.7英寸AMOLED 妙享背屏",
            "内存": "16GB LPDDR5X 8533Mbps",
            "存储": "512GB / 1TB UFS 4.1",
            "后置主摄": "5000万像素 光影猎人 950L (f/1.6, OIS, 23mm, 1/1.3\")",
            "后置潜望长焦": "5000万像素 GN8 (f/2.5, OIS, 120mm, 5X光学变焦)",
            "后置浮动长焦": "5000万像素 (f/1.8, OIS, 70mm)",
            "后置超广角": "5000万像素 (f/2.2, 122°)",
            "前置相机": "3200万像素 (f/2.0)",
            "视频拍摄": "8K@30fps, 4K@60/120fps, 10-bit Dolby Vision HDR",
            "电池容量": "7500mAh小米金沙江电池",
            "有线充电": "90W 小米澎湃快充",
            "无线充电": "80W 小米澎湃无线快充",
            "反向充电": "支持无线反向充电",
            "机身尺寸": "162.5 × 76.8 × 8.8mm",
            "机身重量": "228g",
            "机身材质": "金属中框 + 陶瓷后盖",
            "指纹识别": "超声波屏下指纹",
            "面部识别": "AI面部解锁",
            "NFC": "支持",
            "红外遥控": "支持",
            "立体声": "立体声双扬声器 + 4麦克风阵列",
            "音频认证": "Hi-Res & Hi-Res Audio Wireless, Dolby Atmos",
            "马达": "X轴线性马达",
            "防水防尘": "IP68",
            "Wi-Fi": "Wi-Fi 7 (802.11be)",
            "蓝牙": "蓝牙6.0",
            "定位": "GPS(L1+L5)/北斗/GLONASS/Galileo/QZSS/NavIC",
            "5G网络": "SA/NSA双模5G",
            "特色功能": "妙享背屏 + 双向卫星通信",
            "操作系统": "小米澎湃OS 3 (Xiaomi HyperOS 3)"
          },
          quickSpecs: {
            screen: "6.9\" 2K 144Hz",
            camera: "徕卡四摄 50MP",
            battery: "7500mAh + 90W"
          }
        }
      }
    },
    xiaomi15series: {
      name: "小米 15 系列",
      slogan: "徕卡光学 Summilux 高速镜头",
      heroGradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
      products: {
        xiaomi15: {
          name: "小米15",
          price: "4499元起",
          image: "xiaomi15.jpg",
          slogan: "徕卡光学 Summilux 高速镜头",
          specs: {
            "处理器": "骁龙8至尊版 (Snapdragon 8 Elite)",
            "屏幕": "6.36英寸 CrystalRes AMOLED",
            "分辨率": "2670 × 1200 (460 ppi)",
            "刷新率": "1-120Hz LTPO",
            "内存": "12GB / 16GB LPDDR5X",
            "存储": "256GB / 512GB / 1TB UFS 4.0",
            "后置主摄": "5000万像素 光影猎人900 (f/1.62, OIS)",
            "后置长焦": "5000万像素 浮动长焦 (f/2.0, OIS, 60mm)",
            "后置超广角": "5000万像素 (f/2.2, 115°)",
            "前置相机": "3200万像素 (f/2.0)",
            "电池容量": "5400mAh",
            "有线充电": "90W 快充",
            "无线充电": "50W 无线快充",
            "机身尺寸": "152.3 × 71.2 × 8.08mm",
            "机身重量": "191g",
            "防水防尘": "IP68",
            "操作系统": "小米澎湃OS 2"
          },
          quickSpecs: {
            screen: "6.36\" 1.5K AMOLED",
            camera: "徕卡三摄 50MP",
            battery: "5400mAh + 90W"
          }
        },
        xiaomi15pro: {
          name: "小米15 Pro",
          price: "5299元起",
          image: "xiaomi15pro.jpg",
          slogan: "徕卡专业影像 旗舰之作",
          specs: {
            "处理器": "骁龙8至尊版 (Snapdragon 8 Elite)",
            "屏幕": "6.73英寸 2K AMOLED",
            "分辨率": "3200 × 1440 (522 ppi)",
            "刷新率": "1-120Hz LTPO",
            "内存": "12GB / 16GB LPDDR5X",
            "存储": "256GB / 512GB / 1TB UFS 4.0",
            "后置主摄": "5000万像素 (f/1.4, OIS, 1/1.31\")",
            "后置潜望长焦": "5000万像素 (f/2.5, OIS, 120mm, 5X)",
            "后置超广角": "5000万像素 (f/2.2, 115°)",
            "前置相机": "3200万像素 (f/2.0)",
            "电池容量": "6100mAh",
            "有线充电": "90W 快充",
            "无线充电": "50W 无线快充",
            "机身尺寸": "161.3 × 75.3 × 8.4mm",
            "机身重量": "213g",
            "防水防尘": "IP68",
            "特色功能": "双向卫星通信",
            "操作系统": "小米澎湃OS 2"
          },
          quickSpecs: {
            screen: "6.73\" 2K AMOLED",
            camera: "徕卡三摄 50MP",
            battery: "6100mAh + 90W"
          }
        },
        xiaomi15ultra: {
          name: "小米15 Ultra",
          price: "6499元起",
          image: "xiaomi15ultra.jpg",
          slogan: "徕卡光学 一英寸大底",
          specs: {
            "处理器": "骁龙8至尊版 (Snapdragon 8 Elite)",
            "屏幕": "6.73英寸 WQHD+ AMOLED",
            "分辨率": "3200 × 1440 (522 ppi)",
            "刷新率": "1-120Hz LTPO",
            "内存": "16GB LPDDR5X",
            "存储": "512GB / 1TB UFS 4.1",
            "后置主摄": "5000万像素 LYT-900 (f/1.63, 1\", OIS)",
            "后置2亿像素超长焦": "200MP (f/2.6, OIS, 100mm)",
            "后置浮动长焦": "5000万像素 (f/1.8, OIS, 70mm)",
            "后置超广角": "5000万像素 (f/2.2, 115°)",
            "前置相机": "3200万像素 (f/2.0)",
            "电池容量": "5410mAh",
            "有线充电": "90W 快充",
            "无线充电": "80W 无线快充",
            "机身尺寸": "161.3 × 75.3 × 9.35mm",
            "机身重量": "226g",
            "防水防尘": "IP68",
            "操作系统": "小米澎湃OS 2"
          },
          quickSpecs: {
            screen: "6.73\" 2K AMOLED",
            camera: "徕卡四摄 200MP",
            battery: "5410mAh + 90W"
          }
        }
      }
    },
    xiaomi14series: {
      name: "小米 14 系列",
      slogan: "徕卡光学 专业影像",
      heroGradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
      products: {
        xiaomi14: {
          name: "小米14",
          price: "3999元起",
          image: "xiaomi14.jpg",
          slogan: "徕卡光学 进阶之作",
          specs: {
            "处理器": "第三代骁龙8 (Snapdragon 8 Gen 3)",
            "屏幕": "6.36英寸 AMOLED",
            "分辨率": "2670 × 1200 (460 ppi)",
            "刷新率": "1-120Hz LTPO",
            "内存": "8GB / 12GB / 16GB LPDDR5X",
            "存储": "256GB / 512GB / 1TB UFS 4.0",
            "后置主摄": "5000万像素 光影猎人900 (f/1.6, OIS)",
            "后置浮动长焦": "5000万像素 (f/2.0, OIS, 75mm)",
            "后置超广角": "5000万像素 (f/2.2, 115°)",
            "前置相机": "3200万像素 (f/2.0)",
            "电池容量": "4610mAh",
            "有线充电": "90W 快充",
            "无线充电": "50W 无线快充",
            "机身尺寸": "152.8 × 71.5 × 8.20mm",
            "机身重量": "193g",
            "防水防尘": "IP68",
            "操作系统": "小米澎湃OS"
          },
          quickSpecs: {
            screen: "6.36\" 1.5K OLED",
            camera: "徕卡三摄 50MP",
            battery: "4610mAh + 90W"
          }
        },
        xiaomi14pro: {
          name: "小米14 Pro",
          price: "4999元起",
          image: "xiaomi14pro.jpg",
          slogan: "徕卡Summilux可变光圈镜头",
          specs: {
            "处理器": "第三代骁龙8 (Snapdragon 8 Gen 3)",
            "屏幕": "6.73英寸 全等深微曲屏",
            "分辨率": "3200 × 1440 (522 ppi)",
            "刷新率": "1-120Hz LTPO",
            "内存": "12GB / 16GB LPDDR5X",
            "存储": "256GB / 512GB / 1TB UFS 4.0",
            "后置主摄": "5000万像素 (f/1.42-f/4.0可变光圈，OIS)",
            "后置浮动长焦": "5000万像素 (f/2.0, OIS, 75mm)",
            "后置超广角": "5000万像素 (f/2.2, 115°)",
            "前置相机": "3200万像素 (f/2.0)",
            "电池容量": "4880mAh",
            "有线充电": "120W 快充",
            "无线充电": "50W 无线快充",
            "机身尺寸": "161.4 × 75.3 × 8.49mm",
            "机身重量": "223g",
            "防水防尘": "IP68",
            "操作系统": "小米澎湃OS"
          },
          quickSpecs: {
            screen: "6.73\" 2K AMOLED",
            camera: "徕卡三摄 可变光圈",
            battery: "4880mAh + 120W"
          }
        },
        xiaomi14ultra: {
          name: "小米14 Ultra",
          price: "5999元起",
          image: "xiaomi14ultra.jpg",
          slogan: "徕卡全明星四摄 一英寸大底",
          specs: {
            "处理器": "第三代骁龙8 (Snapdragon 8 Gen 3)",
            "屏幕": "6.73英寸 WQHD+ AMOLED",
            "分辨率": "3200 × 1440 (522 ppi)",
            "刷新率": "1-120Hz LTPO",
            "内存": "16GB LPDDR5X",
            "存储": "512GB / 1TB UFS 4.0",
            "后置主摄": "5000万像素 LYT-900 (f/1.63-f/4.0, OIS, 1\")",
            "后置浮动长焦": "5000万像素 IMX858 (f/1.8, OIS, 75mm)",
            "后置潜望长焦": "5000万像素 IMX858 (f/2.5, OIS, 120mm)",
            "后置超广角": "5000万像素 IMX858 (f/1.8, 122°)",
            "前置相机": "3200万像素 (f/2.0)",
            "电池容量": "5000mAh",
            "有线充电": "90W 快充",
            "无线充电": "80W 无线快充",
            "机身尺寸": "161.4 × 75.3 × 9.20mm",
            "机身重量": "219.8g",
            "防水防尘": "IP68",
            "特色功能": "双向卫星通信",
            "操作系统": "小米澎湃OS"
          },
          quickSpecs: {
            screen: "6.73\" 2K AMOLED",
            camera: "徕卡四摄 1\"",
            battery: "5000mAh + 90W"
          }
        }
      }
    }
  };

  // 当前状态
  let currentSeries = "xiaomi15series";
  let currentProduct = "xiaomi15";

  // 渲染产品标签
  function renderProductTabs() {
    const container = document.getElementById("productTabs");
    if (!container) return;

    const series = productsData[currentSeries];
    container.innerHTML = Object.entries(series.products).map(([key, product]) => `
      <button class="product-tab ${key === currentProduct ? 'active' : ''}" 
              onclick="selectProduct('${key}')">
        ${product.name}
      </button>
    `).join("");
  }

  // 渲染产品内容
  function renderProduct() {
    const series = productsData[currentSeries];
    const product = series.products[currentProduct];

    // 更新产品信息
    const nameEl = document.getElementById("productName");
    const sloganEl = document.getElementById("productSlogan");
    const priceEl = document.getElementById("productPrice");
    const imageEl = document.getElementById("heroImage");
    const screenSpecEl = document.getElementById("screenSpec");
    const cameraSpecEl = document.getElementById("cameraSpec");
    const batterySpecEl = document.getElementById("batterySpec");

    if (nameEl) nameEl.textContent = product.name;
    if (sloganEl) sloganEl.textContent = product.slogan;
    if (priceEl) priceEl.textContent = product.price;
    
    if (imageEl) {
      imageEl.style.opacity = '0';
      setTimeout(() => {
        imageEl.src = product.image + '?t=' + new Date().getTime(); // 添加时间戳防止缓存
        imageEl.alt = product.name;
        console.log('加载图片:', product.name, '->', product.image);
        imageEl.style.opacity = '1';
      }, 200);
    }

    if (product.quickSpecs) {
      if (screenSpecEl) screenSpecEl.textContent = product.quickSpecs.screen;
      if (cameraSpecEl) cameraSpecEl.textContent = product.quickSpecs.camera;
      if (batterySpecEl) batterySpecEl.textContent = product.quickSpecs.battery;
    }

    // 渲染规格参数
    renderSpecs(product.specs);
  }

  // 选择系列
  function selectSeries(seriesKey) {
    if (seriesKey === currentSeries) return;
    
    currentSeries = seriesKey;
    currentProduct = Object.keys(productsData[seriesKey].products)[0];
    
    document.querySelectorAll('.series-card').forEach(card => {
      card.classList.toggle('active', card.dataset.series === seriesKey);
    });
    
    updateHeroSection(seriesKey);
    renderProductTabs();
    renderProduct();
  }

  // 更新 Hero 区域
  function updateHeroSection(seriesKey) {
    const series = productsData[seriesKey];
    const heroTitle = document.getElementById('heroTitle');
    const heroSubtitle = document.getElementById('heroSubtitle');
    const heroSection = document.querySelector('.hero-section');
    const heroContent = document.querySelector('.hero-content');
    
    if (!heroTitle || !heroSubtitle || !heroSection) return;
    
    heroContent.classList.remove('fade-in');
    heroContent.classList.add('fade-out');
    
    setTimeout(() => {
      heroTitle.textContent = series.name;
      heroSubtitle.textContent = series.slogan;
      if (series.heroGradient) {
        heroSection.style.background = series.heroGradient;
      }
      heroContent.classList.remove('fade-out');
      heroContent.classList.add('fade-in');
    }, 500);
  }

  // 选择产品
  window.selectProduct = function(productKey) {
    if (productKey === currentProduct) return;
    currentProduct = productKey;
    renderProductTabs();
    renderProduct();
  };

  // 滚动函数
  window.scrollToSeries = function() {
    document.getElementById('series').scrollIntoView({ behavior: 'smooth' });
  };

  window.scrollToSpecs = function() {
    document.getElementById('specs').scrollIntoView({ behavior: 'smooth' });
  };

  window.showVideo = function() {
    alert('视频功能即将上线！');
  };

  // 渲染规格参数
  function renderSpecs(specs) {
    const container = document.getElementById("specsGrid");
    if (!container) return;

    container.innerHTML = ""; // 先清空
    
    const entries = Object.entries(specs);
    entries.forEach(([key, value], index) => {
      const card = document.createElement("div");
      card.className = "spec-card";
      card.innerHTML = `
        <div class="spec-label">${key}</div>
        <div class="spec-value">${value}</div>
      `;
      container.appendChild(card);
      
      // 延迟显示以形成错落感
      setTimeout(() => {
        card.classList.add("show");
      }, index * 50);
    });
  }

  // 滚动Reveal效果
  function initReveal() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('section, .product-showcase, .series-cards').forEach(el => {
      el.classList.add('reveal');
      observer.observe(el);
    });
  }

  // 滚动时导航高亮
  function updateActiveNavLink() {
    const sections = ['home', 'series', 'specs'];
    const navItems = document.querySelectorAll('.nav-item');
    
    let current = 'home';
    sections.forEach(section => {
      const el = document.getElementById(section);
      if (el && window.pageYOffset >= el.offsetTop - 100) {
        current = section;
      }
    });

    navItems.forEach(item => {
      item.classList.remove('active');
      if (item.getAttribute('href') === `#${current}`) {
        item.classList.add('active');
      }
    });
  }

  // 初始化
  document.addEventListener('DOMContentLoaded', () => {
    // 确保默认是小米 17 系列
    currentSeries = "xiaomi17series";
    currentProduct = "xiaomi17";
    
    // 初始化 Hero 区域
    const defaultSeries = productsData[currentSeries];
    if (defaultSeries) {
      document.getElementById('heroTitle').textContent = defaultSeries.name;
      document.getElementById('heroSubtitle').textContent = defaultSeries.slogan;
      if (defaultSeries.heroGradient) {
        document.querySelector('.hero-section').style.background = defaultSeries.heroGradient;
      }
    }
    
    renderProductTabs();
    renderProduct();
    initReveal(); // 初始化滚动揭示

    // 系列卡片点击事件
    document.querySelectorAll('.series-card').forEach(card => {
      card.addEventListener('click', () => {
        const seriesKey = card.dataset.series;
        selectSeries(seriesKey);
      });
    });

    // 导航激活状态
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
      item.addEventListener('click', (e) => {
        const target = item.getAttribute('href');
        if (target.startsWith('#')) {
          e.preventDefault();
          document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });

    // 滚动监听
    window.addEventListener('scroll', () => {
      const nav = document.querySelector('.global-nav');
      const currentScroll = window.pageYOffset;
      
      // 导航阴影
      if (currentScroll > 50) {
        nav.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.1)';
        nav.style.height = '56px';
      } else {
        nav.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.04)';
        nav.style.height = '64px';
      }
      
      updateActiveNavLink(); // 滚动高亮导航
    });
  });
})();
