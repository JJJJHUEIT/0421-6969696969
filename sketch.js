let capture;
let pg; // 宣告一個 Graphics 物件作為圖層

function setup() {
  // 建立全螢幕畫布
  createCanvas(windowWidth, windowHeight);
  // 擷取攝影機影像
  capture = createCapture(VIDEO);
  // 隱藏預設產生的 HTML5 video 標籤，只在畫布上顯示
  capture.hide();
  // 初始化圖層，預設先給一個基礎大小
  pg = createGraphics(640, 480);
}

function draw() {
  // 設定背景顏色為 e7c6ff
  background('#e7c6ff');

  // 計算顯示影像的寬高 (整個畫布寬高的 60%)
  let w = width * 0.6;
  let h = height * 0.6;

  // 計算置中座標
  let x = (width - w) / 2;
  let y = (height - h) / 2;

  // 當攝影機成功讀取後，確保圖層大小與攝影機影像寬高一致
  if (capture.width > 0 && (pg.width !== capture.width || pg.height !== capture.height)) {
    pg = createGraphics(capture.width, capture.height);
  }

  // 在 pg 圖層上繪製內容
  pg.clear(); // 讓圖層背景保持透明
  pg.fill(255, 255, 0, 150); // 半透明黃色
  pg.noStroke();
  pg.ellipse(pg.width / 2, pg.height / 2, 100); // 在圖層中心畫圓
  pg.fill(0);
  pg.textAlign(CENTER, CENTER);
  pg.textSize(pg.width * 0.05);
  pg.text("這是覆蓋在上面的內容", pg.width / 2, pg.height / 2 + 70);

  // 處理鏡像並繪製影像
  push();
  // 將座標系移動到影像右側，並水平翻轉
  translate(x + w, y);
  scale(-1, 1);
  image(capture, 0, 0, w, h);
  // 將 pg 圖層繪製在攝影機影像上方
  image(pg, 0, 0, w, h);
  pop();
}

function windowResized() {
  // 當視窗大小改變時，自動調整畫布大小以維持全螢幕
  resizeCanvas(windowWidth, windowHeight);
}
