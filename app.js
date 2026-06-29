/**
 * Schumann Resonance & Cosmic Flow App Logic
 * Standalone Mobile Web SPA
 */

// Colors based on Kp Index
const KP_COLORS = {
  quiet: '#10b981',       // Quiet (Green)
  unsettled: '#f59e0b',   // Unsettled (Yellow/Gold)
  active: '#f97316',      // Active (Orange)
  storm: '#ef4444',       // Storm (Red)
  portal: '#00e5ff',      // Portal (Electric Cyan)
  extreme: '#ffffff'      // Extreme Storm (White / Neon Purple glow)
};

// Spiritual interpretation and recommendations based on Kp index
function getKpSpiritualDetails(kp) {
  if (kp < 3) {
    return {
      label: 'Dengeli Akış (Sakin)',
      spiritual: 'Dengeli Enerji Akışı & Topraklama',
      desc: 'Manyetik alan oldukça dingin ve dengeli. İç gözlem, zihinsel odaklanma, derin gevşeme ve kök çakra topraklama çalışmaları için mükemmel bir zemin. Zihnin gürültüsünü yatıştırmak ve sessizlik meditasyonları yapmak için ideal bir dönem.',
      color: KP_COLORS.quiet
    };
  } else if (kp < 4) {
    return {
      label: 'Enerjisel Kıpırdanma',
      spiritual: 'Yenilenme ve Hafif Duyarlılık',
      desc: 'Elektromanyetik alanda hafif bir uyanış ve hareketlilik var. Aura alanında genişleme ve hafif bir duyarlılık hissedilebilir. Prana akışını dengeleyici nefes egzersizleri ve hafif esneme hareketleri için harika bir zaman dilimi.',
      color: KP_COLORS.unsettled
    };
  } else if (kp < 5) {
    return {
      label: 'Yüksek Titreşim (Aktif)',
      spiritual: 'Yüksek Sezgi ve Hücresel Uyanış',
      desc: 'Aktif bir manyetik alan mevcut. Bilinçaltı kapıları aralanıyor; rüyaların berraklaşması, sezgilerin ve psişik duyarlılığın güçlenmesi olasıdır. Üçüncü göz çalışmaları, rüya günlükleri tutma ve durugörü meditasyonları için çok elverişli bir süreç.',
      color: KP_COLORS.active
    };
  } else if (kp < 6) {
    return {
      label: 'Işık Kapısı (G1 Manyetik Aktivite)',
      spiritual: 'DNA Aktivasyonu & Evrensel Bilgi Akışı',
      desc: 'Güneş\'ten gelen yüksek frekanslı kozmik bilgi paketlerinin iyonosfere ulaştığı özel bir uyanış penceresi. Zihnde uykusuzluk veya fiziksel duyarlılık olarak yansıyan bu etki, aslında derin çakra çalışmaları, DNA aktivasyonu meditasyonları ve yüksek benlikle bağ kurmak için olağanüstü bir fırsattır.',
      color: KP_COLORS.storm
    };
  } else if (kp < 7) {
    return {
      label: 'Kozmik Entegrasyon (G2 Manyetik Aktivite)',
      spiritual: 'Işık Beden Aktivasyonu & Uyumlanma',
      desc: 'Orta şiddette manyetik uyarım. Evrensel enerjinin hücresel düzeyde entegrasyonu gerçekleşiyor. Işık beden aktivasyonu, DNA şablonunun güncellenmesi ve yüksek boyutlu frekanslara uyumlanmak için bu zaman dilimini niyet çalışmaları ve sessiz tefekkür ile değerlendirebilirsiniz.',
      color: KP_COLORS.storm
    };
  } else if (kp < 8) {
    return {
      label: 'Portal Geçişi (G3 Manyetik Aktivite)',
      spiritual: 'Yoğun Işık Kodları & Çakra Dengeleme',
      desc: 'Güçlü bir manyetik aktivite dalgası. Aura alanınız yoğun kozmik ışık kodlarıyla yıkanıyor. Duygusal dalgalanmalar ve uykuya dalışta zorlanmalar, eski kalıpların salınımına işaret eder. Çakra dengeleme, kalp kapısını açma ve kristal şifa meditasyonları için zirve noktası.',
      color: KP_COLORS.portal
    };
  } else if (kp < 9) {
    return {
      label: 'Hücresel Dönüşüm (G4 Manyetik Aktivite)',
      spiritual: 'Yüksek Boyutlu Frekans Uyumu',
      desc: 'Şiddetli manyetik uyarım ve kozmik akış. Hücreleriniz ve DNA iplikçikleriniz yüksek güneş kodlarını soğuruyor. Bu yoğun enerji altında kendinizi zorlamadan sessizce uzanarak meditasyon yapabilir, aura temizliği ve uyanış niyetlerinize odaklanarak kozmik akışla bütünleşebilirsiniz.',
      color: KP_COLORS.portal
    };
  } else {
    return {
      label: 'Ekstrem Kozmik Portal (G5)',
      spiritual: 'Kolektif Bilinçte Muazzam Vites Değişimi',
      desc: 'Zirve seviyede elektromanyetik uyanış ve ışık portalı! Kolektif bilinçte muazzam bir vites değişimi. Bu olağanüstü kozmik akışı sessizce oturup taç ve kalp çakralarınızdan tüm bedeninize akan beyaz ışığı imgeleyerek, derin frekans meditasyonları ve DNA aktivasyon niyetleriyle taçlandırın.',
      color: KP_COLORS.extreme
    };
  }
}

// Global App State
const state = {
  liveData: null,
  activeKp: 0,
  isSimulating: false,
  simulatedKp: 0,
  notificationsEnabled: false,
  spectrogramHoveredItem: null,
  chartHoveredItem: null,
  isPremium: localStorage.getItem('is_premium') === 'true'
};

// Setup DOM elements
const el = {
  get loadingOverlay() { return document.getElementById('loading-overlay'); },
  get refreshBtn() { return document.getElementById('refresh-btn'); },
  get backBtn() { return document.getElementById('back-btn'); },
  get kpVal() { return document.getElementById('kp-val'); },
  get kpRadialRing() { return document.getElementById('kp-radial-ring'); },
  get statusLabel() { return document.getElementById('status-label'); },
  get statusSpiritual() { return document.getElementById('status-spiritual'); },
  get lastUpdate() { return document.getElementById('last-update'); },
  get analysisText() { return document.getElementById('analysis-text'); },
  
  // Custom Bar Chart
  get customBarChart() { return document.getElementById('custom-bar-chart'); },
  get chartTooltip() { return document.getElementById('chart-tooltip'); },
  get chartTooltipTime() { return document.getElementById('chart-tooltip-time'); },
  get chartTooltipKp() { return document.getElementById('chart-tooltip-kp'); },
  get chartTooltipPlaceholder() { return document.getElementById('chart-tooltip-placeholder'); },
  
  // Spectrogram Canvas
  get spectrogramCanvas() { return document.getElementById('spectrogram-canvas'); },
  get spectrogramTooltip() { return document.getElementById('spectrogram-tooltip'); },
  get specTooltipTime() { return document.getElementById('spec-tooltip-time'); },
  get specTooltipKp() { return document.getElementById('spec-tooltip-kp'); },
  get specTooltipStatus() { return document.getElementById('spec-tooltip-status'); },
  get specTooltipPlaceholder() { return document.getElementById('spec-tooltip-placeholder'); },
  
  // Simulator
  get simulatorSlider() { return document.getElementById('simulator-slider'); },
  get simulatedVal() { return document.getElementById('simulated-val'); },
  get resetSimBtn() { return document.getElementById('reset-sim-btn'); },
  
  // Notifications
  get alertToast() { return document.getElementById('alert-toast'); },
  get toastMessage() { return document.getElementById('toast-message'); },
  
  // Accordion Guide
  get guideHeader() { return document.getElementById('guide-accordion-header'); },
  get guideContent() { return document.getElementById('guide-accordion-content'); },
  get accordionArrow() { return document.getElementById('accordion-arrow'); },
  
  // Premium Upgrade Elements
  get premiumModal() { return document.getElementById('premium-modal'); },
  get closePremiumBtn() { return document.getElementById('close-premium-btn'); },
  get upgradeActionBtn() { return document.getElementById('upgrade-action-btn'); }
};

// Initialize starfield canvas background
function initStarfield() {
  const canvas = document.getElementById('starfield-canvas');
  const ctx = canvas.getContext('2d');
  
  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;
  
  const stars = [];
  const starCount = Math.floor((width * height) / 8000);
  
  for (let i = 0; i < starCount; i++) {
    stars.push({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 1.5 + 0.5,
      opacity: Math.random(),
      speed: Math.random() * 0.05 + 0.01,
      flashSpeed: Math.random() * 0.02 + 0.005
    });
  }
  
  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });
  
  function animate() {
    ctx.fillStyle = '#030308';
    ctx.fillRect(0, 0, width, height);
    
    // Draw auroral background glows
    const time = Date.now() * 0.0003;
    const gradient = ctx.createRadialGradient(
      width * 0.8 + Math.sin(time) * 100, 
      height * 0.2 + Math.cos(time * 0.8) * 100, 
      0,
      width * 0.8, 
      height * 0.2, 
      width * 0.5
    );
    
    // Convert dynamic Kp color to transparent glows
    const glowColor = getKpSpiritualDetails(state.activeKp).color;
    gradient.addColorStop(0, glowColor + '08');
    gradient.addColorStop(0.5, glowColor + '03');
    gradient.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
    
    // Animate stars
    ctx.fillStyle = '#ffffff';
    stars.forEach(star => {
      ctx.globalAlpha = star.opacity;
      ctx.fillRect(star.x, star.y, star.size, star.size);
      
      // Star twinkling
      star.opacity += star.flashSpeed;
      if (star.opacity > 1 || star.opacity < 0.1) {
        star.flashSpeed = -star.flashSpeed;
      }
      
      // Star drift
      star.y -= star.speed;
      if (star.y < 0) {
        star.y = height;
        star.x = Math.random() * width;
      }
    });
    
    ctx.globalAlpha = 1.0;
    requestAnimationFrame(animate);
  }
  
  animate();
}

// Generate premium simulated data in case of offline/CORS
function generateMockData() {
  const now = new Date();
  const history = [];
  
  // Generate 24 blocks (3-hourly) spanning 72 hours
  // 16 observed (past 48 hours) + 8 predicted (future 24 hours)
  for (let idx = 0; idx < 24; idx++) {
    const timeTag = new Date(now.getTime() + (idx - 15) * 3 * 60 * 60 * 1000);
    
    // Create organic waving pattern for Kp indexes
    let baseKp = 1.5 + Math.sin(idx * 0.5) * 1.2 + Math.cos(idx * 0.8) * 0.8;
    if (idx === 12 || idx === 13) baseKp += 2.5; // Simulate a brief burst in the past
    
    const kpVal = Math.max(0.3, Math.min(8.7, baseKp));
    
    history.push({
      time: timeTag.toISOString(),
      kp: Math.round(kpVal * 100) / 100,
      predicted: idx > 15 // Last 8 are forecast
    });
  }
  
  const currentKp = history[15].kp; // Last observed item (which is 'now')
  const status = getKpSpiritualDetails(currentKp);
  
  return {
    current_kp: currentKp,
    status_label: status.label,
    status_desc: status.desc,
    updated_at: history[15].time,
    history: history
  };
}

// Render dynamic styles (glowing ring, text colors)
function updateDynamicStyles(kp) {
  state.activeKp = kp;
  const details = getKpSpiritualDetails(kp);
  
  // Set active glow variable in CSS
  document.documentElement.style.setProperty('--active-glow', details.color);
  
  // Update dashboard elements
  el.kpVal.textContent = kp.toFixed(2);
  el.statusLabel.textContent = details.label;
  el.statusSpiritual.textContent = details.spiritual;
  el.analysisText.textContent = details.desc;
  
  // Animate the radial ring pulse rate based on intensity
  const speed = Math.max(1, 4 - (kp / 3)); // higher Kp = faster speed (1s minimum, 4s maximum)
  el.kpRadialRing.style.animationDuration = `${speed}s`;
}

// Render Custom Bar Chart
function renderTrendChart(history) {
  el.customBarChart.innerHTML = '';
  
  const now = Date.now();
  
  history.forEach((item, idx) => {
    const barWrapper = document.createElement('div');
    barWrapper.className = 'chart-bar-wrapper';
    
    const bar = document.createElement('div');
    bar.className = 'chart-bar';
    const itemTime = new Date(item.time).getTime();
    const isPredicted = itemTime >= now;
    if (isPredicted) {
      bar.classList.add('predicted');
    }
    
    // Proportional height
    const heightPct = Math.max(10, (item.kp / 9) * 100);
    bar.style.height = `${heightPct}%`;
    
    // Get colors
    const color = getKpSpiritualDetails(item.kp).color;
    bar.style.backgroundColor = color;
    bar.style.borderColor = color;
    bar.style.color = color; // For cursor hover shadow reference
    
    barWrapper.appendChild(bar);
    
    // Interactive mouse / touch triggers
    const triggerDetails = () => {
      el.chartTooltip.classList.remove('hidden');
      el.chartTooltipPlaceholder.classList.add('hidden');
      
      const timeStr = formatTimeRange(item.time);
      const isForecastText = isPredicted ? ' (⚠️ Tahmin - Değişebilir)' : ' (✅ Kesinleşmiş Ölçüm)';
      el.chartTooltipTime.textContent = `Zaman: ${timeStr}${isForecastText}`;
      el.chartTooltipKp.textContent = item.kp.toFixed(2);
      el.chartTooltipKp.style.color = color;
    };
    
    barWrapper.addEventListener('mouseenter', triggerDetails);
    barWrapper.addEventListener('touchstart', (e) => {
      e.preventDefault();
      triggerDetails();
    });
    
    el.customBarChart.appendChild(barWrapper);
  });
  
  // Draw the "ŞİMDİ" (NOW) line at the exact current time
  if (history.length > 0) {
    const t0 = new Date(history[0].time).getTime();
    const tEnd = new Date(history[history.length - 1].time).getTime() + 3 * 60 * 60 * 1000;
    
    if (now >= t0 && now <= tEnd) {
      const pct = (now - t0) / (tEnd - t0);
      
      const divider = document.createElement('div');
      divider.className = 'chart-now-divider';
      divider.style.left = `${pct * 100}%`;
      
      const label = document.createElement('div');
      label.className = 'chart-now-text';
      label.innerText = 'ŞİMDİ';
      
      divider.appendChild(label);
      el.customBarChart.appendChild(divider);
    }
  }
}

// Render HTML5 Canvas Spectrogram (Schumann Waterfall)
function renderSpectrogram(history) {
  const canvas = el.spectrogramCanvas;
  const ctx = canvas.getContext('2d');
  
  const width = canvas.width;
  const height = canvas.height;
  
  // Clear spectrogram
  ctx.fillStyle = '#030308';
  ctx.fillRect(0, 0, width, height);
  
  // Draw base background glow
  const colWidth = width / history.length;
  
  // Helper to map Kp value to canvas color representation
  const getKpRGB = (kp) => {
    if (kp < 3) return { r: 16, g: 185, b: 129 }; // Sakin Green
    if (kp < 4) return { r: 245, g: 158, b: 11 };  // Amber
    if (kp < 5) return { r: 249, g: 115, b: 22 };  // Orange
    if (kp < 8) return { r: 239, g: 68, b: 68 };   // Red
    return { r: 0, g: 229, b: 255 };               // Portal Blue
  };
  
  const now = Date.now();
  const t0 = history.length > 0 ? new Date(history[0].time).getTime() : 0;
  const tN = history.length > 0 ? new Date(history[history.length - 1].time).getTime() : 0;
  
  // Interpolate and paint columns
  for (let x = 0; x < width; x++) {
    const pct = x / width;
    const indexFloat = pct * (history.length - 1);
    const indexLow = Math.floor(indexFloat);
    const indexHigh = Math.min(indexLow + 1, history.length - 1);
    const weight = indexFloat - indexLow;
    
    // Linear interpolation of Kp index
    const kp = history[indexLow].kp * (1 - weight) + history[indexHigh].kp * weight;
    
    const t = t0 + pct * (tN - t0);
    const isForecast = t >= now;
    
    const rgb = getKpRGB(kp);
    const opacityFactor = isForecast ? 0.35 : 1.0;
    
    // Render columns as vertical gradient bars resembling frequency spikes
    const grad = ctx.createLinearGradient(x, 0, x, height);
    grad.addColorStop(0.0, 'rgba(0,0,0,1)');
    // 32 Hz
    grad.addColorStop(0.18, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${0.1 * opacityFactor})`);
    grad.addColorStop(0.28, 'rgba(0,0,0,1)');
    // 26 Hz
    grad.addColorStop(0.38, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${0.2 * opacityFactor})`);
    grad.addColorStop(0.48, 'rgba(0,0,0,1)');
    // 20 Hz
    grad.addColorStop(0.58, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${0.35 * opacityFactor})`);
    grad.addColorStop(0.68, 'rgba(0,0,0,1)');
    // 14 Hz
    grad.addColorStop(0.78, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${0.6 * opacityFactor})`);
    grad.addColorStop(0.85, 'rgba(0,0,0,1)');
    // 7.8 Hz (Schumann fundamental resonance - highly active)
    grad.addColorStop(0.92, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${0.9 * opacityFactor})`);
    grad.addColorStop(0.98, 'rgba(0,0,0,1)');
    grad.addColorStop(1.0, 'rgba(0,0,0,1)');
    
    ctx.strokeStyle = grad;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
    
    // Draw vertical lightning flashes for high Kp observed storms (geomagnetic bursts)
    if (kp >= 4.0 && !isForecast && x % 16 === 0 && Math.random() < 0.25) {
      ctx.fillStyle = `rgba(255, 255, 255, ${(kp / 9) * 0.35})`;
      ctx.fillRect(x - 0.5, 0, 1.5, height);
    }
  }
  
  // Draw "ŞİMDİ" (NOW) vertical line at the exact current time
  if (history.length > 0) {
    if (now >= t0 && now <= tN) {
      const pct = (now - t0) / (tN - t0);
      const dividerX = pct * width;
      
      ctx.save();
      ctx.strokeStyle = '#00e5ff';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(dividerX, 0);
      ctx.lineTo(dividerX, height);
      ctx.stroke();
      
      // Draw "ŞİMDİ" text bubble
      ctx.fillStyle = '#030308';
      ctx.fillRect(dividerX - 20, height - 15, 40, 15);
      ctx.strokeStyle = '#00e5ff';
      ctx.setLineDash([]);
      ctx.strokeRect(dividerX - 20, height - 15, 40, 15);
      
      ctx.fillStyle = '#00e5ff';
      ctx.font = 'bold 8px Outfit';
      ctx.textAlign = 'center';
      ctx.fillText('ŞİMDİ', dividerX, height - 5);
      ctx.restore();
    }
  }
  
  // Canvas Interactive Hover Triggers
  const handleInteraction = (clientX) => {
    const rect = canvas.getBoundingClientRect();
    const touchX = clientX - rect.left;
    const pct = touchX / rect.width;
    
    if (pct < 0 || pct > 1) return;
    
    const index = Math.min(
      Math.floor(pct * history.length),
      history.length - 1
    );
    
    const item = history[index];
    if (!item) return;
    
    el.spectrogramTooltip.classList.remove('hidden');
    el.specTooltipPlaceholder.classList.add('hidden');
    
    const timeStr = formatTimeRange(item.time);
    const itemTime = new Date(item.time).getTime();
    const isForecastText = itemTime >= now ? ' (⚠️ Tahmin - Değişebilir)' : ' (✅ Kesinleşmiş Ölçüm)';
    const color = getKpSpiritualDetails(item.kp).color;
    
    el.specTooltipTime.innerHTML = `Zaman: <strong style="color: #fff">${timeStr}</strong>${isForecastText}`;
    el.specTooltipKp.textContent = item.kp.toFixed(2);
    el.specTooltipKp.style.color = color;
    el.specTooltipStatus.textContent = getKpSpiritualDetails(item.kp).label;
    el.specTooltipStatus.style.color = color;
  };
  
  canvas.addEventListener('mousemove', (e) => handleInteraction(e.clientX));
  canvas.addEventListener('touchmove', (e) => {
    if (e.touches.length > 0) {
      handleInteraction(e.touches[0].clientX);
    }
  });
}

// Fetch Schumann NOAA Data
async function fetchSchumannData() {
  el.loadingOverlay.classList.remove('hidden');
  el.refreshBtn.firstElementChild.classList.add('spin-anim');
  
  try {
    // Attempting direct fetch from NOAA service
    const response = await fetch('https://services.swpc.noaa.gov/products/noaa-planetary-k-index-forecast.json');
    if (!response.ok) {
      throw new Error('NOAA Server error');
    }
    const list = await response.json();
    
    // Sort or locate observed points
    // Array layout: header first ["time_tag", "kp", "observed"]
    // Filter actual data entries
    const cleanList = list.filter(item => Array.isArray(item) ? false : (item.kp !== undefined));
    
    const now = Date.now();
    let lastObservedIndex = -1;
    for (let i = cleanList.length - 1; i >= 0; i--) {
      const itemTime = new Date(cleanList[i].time_tag.endsWith('Z') ? cleanList[i].time_tag : cleanList[i].time_tag + 'Z').getTime();
      if ((cleanList[i].observed === 'observed' || cleanList[i].observed === 'estimated') && itemTime <= now) {
        lastObservedIndex = i;
        break;
      }
    }
    
    let past = [];
    let future = [];
    let currentKp = 0;
    let lastReadingTime = '';
    
    if (lastObservedIndex !== -1) {
      // Past 48 hours (16 readings)
      const startIdx = Math.max(0, lastObservedIndex - 15);
      past = cleanList.slice(startIdx, lastObservedIndex + 1);
      // Future 24 hours (8 readings)
      future = cleanList.slice(lastObservedIndex + 1, lastObservedIndex + 9);
      
      currentKp = parseFloat(cleanList[lastObservedIndex].kp);
      lastReadingTime = cleanList[lastObservedIndex].time_tag;
      if (!lastReadingTime.endsWith('Z')) lastReadingTime += 'Z';
    } else {
      past = cleanList.slice(-24);
      currentKp = parseFloat(cleanList[cleanList.length - 1].kp);
      lastReadingTime = cleanList[cleanList.length - 1].time_tag;
      if (!lastReadingTime.endsWith('Z')) lastReadingTime += 'Z';
    }
    
    const history = [
      ...past.map(item => ({
        time: item.time_tag.endsWith('Z') ? item.time_tag : item.time_tag + 'Z',
        kp: parseFloat(item.kp),
        predicted: false
      })),
      ...future.map(item => ({
        time: item.time_tag.endsWith('Z') ? item.time_tag : item.time_tag + 'Z',
        kp: parseFloat(item.kp),
        predicted: true
      }))
    ];
    
    state.liveData = {
      current_kp: currentKp,
      updated_at: lastReadingTime,
      history: history
    };
    
  } catch (error) {
    console.warn('NOAA API request failed or was blocked by CORS. Using premium high-fidelity offline mock pipeline.', error);
    state.liveData = generateMockData();
  } finally {
    // Complete fetch cycle, render views
    setTimeout(() => {
      el.loadingOverlay.classList.add('hidden');
      el.refreshBtn.firstElementChild.classList.remove('spin-anim');
      
      if (!state.isSimulating) {
        applyDataState(state.liveData);
      }
    }, 800); // Small delay for nice transition feel
  }
}

// Apply fetched/computed state directly to views
function applyDataState(data) {
  updateDynamicStyles(data.current_kp);
  el.lastUpdate.textContent = `Son Ölçüm: ${formatTime(data.updated_at)}`;
  
  // Render charts
  renderTrendChart(data.history);
  renderSpectrogram(data.history);
}

// Convert ISO string to regional human readable text
function formatTime(timeStr) {
  try {
    const d = new Date(timeStr);
    const dayNames = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
    const hours = String(d.getHours()).padStart(2, '0');
    const minutes = String(d.getMinutes()).padStart(2, '0');
    return `${dayNames[d.getDay()]} ${hours}:${minutes}`;
  } catch (e) {
    return timeStr;
  }
}

// Format 3-hour period ranges
function formatTimeRange(timeStr) {
  try {
    const dStart = new Date(timeStr);
    const dEnd = new Date(dStart.getTime() + 3 * 60 * 60 * 1000);
    const dayNames = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
    
    const startDay = dayNames[dStart.getDay()];
    const startHours = String(dStart.getHours()).padStart(2, '0');
    
    const endDay = dayNames[dEnd.getDay()];
    const endHours = String(dEnd.getHours()).padStart(2, '0');
    
    if (startDay !== endDay) {
      return `${startDay} ${startHours}:00 - ${endDay} ${endHours}:00`;
    }
    return `${startDay} ${startHours}:00 - ${endHours}:00`;
  } catch (e) {
    return timeStr;
  }
}

// Show premium in-app toast
function showToast(message) {
  el.toastMessage.innerHTML = message;
  el.alertToast.classList.add('show');
  
  setTimeout(() => {
    el.alertToast.classList.remove('show');
  }, 4500);
}

// Setup notifications controls
// Setup notifications controls
function setupNotifications() {
  // Render card based on state
  renderNotificationCard();
  
  // Premium modal close handler
  if (el.closePremiumBtn) {
    el.closePremiumBtn.addEventListener('click', closePremiumModal);
  }
  
  // Premium Upgrade Button Sim Click Handler
  if (el.upgradeActionBtn) {
    el.upgradeActionBtn.addEventListener('click', () => {
      showToast('<strong>Ödeme başarılı!</strong><br>Kozmik Portal Premium üyeliğiniz aktif edildi.');
      state.isPremium = true;
      localStorage.setItem('is_premium', 'true');
      closePremiumModal();
      
      // Re-render card with active states
      renderNotificationCard();
    });
  }
}

function renderNotificationCard() {
  const card = document.getElementById('notification-card');
  if (!card) return;
  
  if (!state.isPremium) {
    card.innerHTML = `
      <div class="notification-row">
        <div class="notification-left-icon">
          <i data-lucide="lock" id="notification-lock-icon" class="lock-icon-gold"></i>
        </div>
        <div class="notification-info">
          <div class="notification-title-row">
            <h4>Kozmik Rezonans Bildirimleri</h4>
            <span id="level-badge" class="badge lock-badge">PREMIUM</span>
          </div>
          <p id="notification-desc">Bu özellik Premium üyelerimiz içindir. Premium'a yükselterek bildirimleri aktif edebilirsiniz.</p>
        </div>
        <div class="notification-action" id="notification-action-container">
          <button id="unlock-notifications-btn" class="btn-lock-gold">Satın Al</button>
        </div>
      </div>
    `;
    
    // Bind purchase trigger
    const unlockBtn = document.getElementById('unlock-notifications-btn');
    if (unlockBtn) {
      unlockBtn.addEventListener('click', openPremiumModal);
    }
    card.style.cursor = 'pointer';
    card.onclick = (e) => {
      if (e.target.id !== 'unlock-notifications-btn' && !e.target.closest('#unlock-notifications-btn')) {
        openPremiumModal();
      }
    };
  } else {
    // Premium Active state
    const stored = localStorage.getItem('schumann_notifications');
    const checkedAttr = stored === 'true' ? 'checked' : '';
    
    card.onclick = null;
    card.style.cursor = 'default';
    
    card.innerHTML = `
      <div class="notification-row">
        <div class="notification-left-icon">
          <i data-lucide="bell" id="bell-icon" class="bell-icon ${stored === 'true' ? 'active' : ''}"></i>
        </div>
        <div class="notification-info">
          <div class="notification-title-row">
            <h4>Kozmik Rezonans Bildirimleri</h4>
            <span id="level-badge" class="badge" style="background: linear-gradient(135deg, #00e5ff 0%, #008b9b 100%); box-shadow: 0 0 10px rgba(0, 229, 255, 0.4); color: #000; font-weight: 900; letter-spacing: 0.8px;">AKTİF</span>
          </div>
          <p id="notification-desc">Manyetik fırtınalarda (Kp ≥ 5) anlık uyanış kapısı ve güneş fıntınası uyarıları alın.</p>
        </div>
        <div class="toggle-container">
          <label class="switch">
            <input type="checkbox" id="notification-toggle" ${checkedAttr}>
            <span class="switch-slider round"></span>
          </label>
        </div>
      </div>
    `;
    
    // Bind toggle events
    const toggle = document.getElementById('notification-toggle');
    const bellIcon = document.getElementById('bell-icon');
    
    if (toggle) {
      toggle.addEventListener('change', (e) => {
        const active = e.target.checked;
        state.notificationsEnabled = active;
        localStorage.setItem('schumann_notifications', String(active));
        
        if (active) {
          if (bellIcon) bellIcon.classList.add('active');
          
          // Request Web Notifications permission
          if ('Notification' in window) {
            if (Notification.permission === 'default') {
              Notification.requestPermission().then(permission => {
                if (permission === 'granted') {
                  new Notification("Kozmik Rezonans Bildirimleri Aktif!", {
                    body: "Gezegen genelinde jeomanyetik fırtına (Kp ≥ 5) olduğunda anlık uyarı alacaksınız.",
                    icon: 'https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?w=100'
                  });
                }
              });
            }
          }
          
          showToast('<strong>Kozmik Rezonans Bildirimleri Aktif!</strong><br>Anlık güneş fırtınası uyarıları cihazınıza iletilecektir.');
        } else {
          if (bellIcon) bellIcon.classList.remove('active');
          showToast('Kozmik rezonans bildirimleri kapatıldı.');
        }
      });
    }
  }
  
  // Re-run lucide icons parsing
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function openPremiumModal() {
  el.premiumModal.classList.remove('hidden');
}

function closePremiumModal() {
  el.premiumModal.classList.add('hidden');
}

// Setup simulation sliders
function setupSimulator() {
  el.simulatorSlider.addEventListener('input', (e) => {
    const val = parseFloat(e.target.value);
    state.isSimulating = true;
    state.simulatedKp = val;
    
    el.simulatedVal.textContent = `Kp ${val.toFixed(1)}`;
    el.resetSimBtn.classList.remove('hidden');
    
    // Modify active styles
    updateDynamicStyles(val);
    
    // Re-generate chart & spectrogram containing simulated peak values
    if (state.liveData) {
      const simulatedHistory = state.liveData.history.map((item, idx) => {
        // Create peak at the current/latest observed index (index 15)
        if (idx === 15) {
          return { ...item, kp: val };
        }
        return item;
      });
      
      renderTrendChart(simulatedHistory);
      renderSpectrogram(simulatedHistory);
    }
    
    // Trigger simulated push notification if simulated Kp crosses threshold (Kp >= 5)
    if (val >= 5.0 && state.notificationsEnabled) {
      // Throttle simulated alerts to avoid spamming
      if (!state.alertCooldown) {
        state.alertCooldown = true;
        setTimeout(() => {
          showToast(`⚠️ <strong>KRİTİK KOZMİK AKIŞ: Kp ${val.toFixed(1)}!</strong><br>İyonosferde güçlü fırtına uyarısı. Derin DNA aktivasyon portalı açıldı.`);
          state.alertCooldown = false;
        }, 1500);
      }
    }
  });
  
  el.resetSimBtn.addEventListener('click', () => {
    state.isSimulating = false;
    el.simulatorSlider.value = 0;
    el.simulatedVal.textContent = 'Canlı Akış';
    el.resetSimBtn.classList.add('hidden');
    
    if (state.liveData) {
      applyDataState(state.liveData);
    }
  });
}

// Setup Accordion accordion guides
function setupAccordion() {
  el.guideHeader.addEventListener('click', () => {
    el.guideContent.classList.toggle('hidden');
    el.accordionArrow.classList.toggle('rotated');
  });
}

// Back action handler (for native feels)
function setupNavigation() {
  el.backBtn.addEventListener('click', () => {
    showToast('Bu özellik Schumann Rezonansı ana uygulamasında aktif olacaktır.');
  });
}

// Main Setup on Window Load
window.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide icons
  lucide.createIcons();
  
  // Start star animation
  initStarfield();
  
  // Set up events
  setupNavigation();
  setupNotifications();
  setupSimulator();
  setupAccordion();
  
  // Setup auto-refresh buttons
  el.refreshBtn.addEventListener('click', () => {
    if (!el.refreshBtn.firstElementChild.classList.contains('spin-anim')) {
      fetchSchumannData();
    }
  });
  
  // Fetch data
  fetchSchumannData();
  
  // Background poll every 5 minutes
  setInterval(() => {
    fetchSchumannData();
  }, 5 * 60 * 1000);
});
