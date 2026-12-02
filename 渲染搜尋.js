// 初始化全域 mermaid（需先在 HTML 引入 mermaid.min.js）
if (window.mermaid) {
  window.mermaid.initialize({
    startOnLoad: false,
    theme: 'dark'
  });
}

// 建立查表快取，方便用 '(渲染圖001)' 快速找到對應的 B 內容
function getChartCodeByKey(key) {
  if (!Array.isArray(window.renderChartList)) return null;
  const found = window.renderChartList.find(item => item.A === key);
  return found ? found.B : null;
}

// 解析單一儲存格內的［嵌入來源(...)］標記
function parseEmbedText(htmlText) {
  const pattern = /［嵌入來源：(\([^()]+\))］/g;
  if (!pattern.test(htmlText)) return null;

  pattern.lastIndex = 0;
  let hasReplaced = false;

  const updatedHtml = htmlText.replace(pattern, (fullMatch, keyWithParens) => {
    const chartCode = getChartCodeByKey(keyWithParens);
    if (!chartCode) {
      return keyWithParens; // 找不到對應圖表時，仍顯示 (渲染圖001)
    }
    hasReplaced = true;
    //<span class="embed-badge">${keyWithParens}</span>　標籤樣式
    return `
      <span class="embed-badge">${keyWithParens}</span>
      <div class="mermaid" data-mermaid-done="0">${chartCode}</div>
    `;
  });

  return hasReplaced ? updatedHtml : null;
}

// 供《圓桌廳堂》-搜尋.js 附加呼叫的主函式
window.runSearchEmbedRender = async function (containerEl = document) {
  // 假設 title 在每一列的第 5 個 td（索引為 4）
  const cells = containerEl.querySelectorAll('tr td:nth-child(5)');

  cells.forEach(td => {
    // 避免同一格被重複解析
    if (td.dataset.embedProcessed === '1') return;
    const nextHtml = parseEmbedText(td.innerHTML);
    if (nextHtml !== null) {
      td.innerHTML = nextHtml;
      td.setAttribute('data-embed-processed', '1');
    }
  });

  // 只挑選尚未渲染過的 .mermaid 區塊交給 Mermaid
  const pendingCharts = Array.from(
    containerEl.querySelectorAll('.mermaid[data-mermaid-done="0"]')
  );

  if (pendingCharts.length > 0 && window.mermaid) {
    pendingCharts.forEach(el => {
      el.setAttribute('data-mermaid-done', '1');
    });
    try {
      await window.mermaid.run({ nodes: pendingCharts });
    } catch (err) {
      console.error('Mermaid 渲染發生錯誤：', err);
    }
  }
};