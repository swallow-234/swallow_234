// sidebar.js
const sidebarContent = `
<ul>
  <a href="https://swallow-234.github.io/swallow_234/%E5%85%AC%E4%BD%88%E6%AC%84">首頁</a>
  <h1 style="text-align: center;">《冥亡伊甸》</h1><hr class="b005">
      <li><a onclick="changeIframe('《冒險者公會大廳》.html')">公佈欄</a></li>
      <li><a onclick="changeIframe('《冥亡伊甸》-範本.html')">版本更新</a></li>

  <h3 style="text-align: center;">《流程概念》</h3><hr class="a001">
      <li><a onclick="changeIframe('倉庫/天災救援.html')">天災救援</a></li>
      <li><a onclick="changeIframe('倉庫/攻佔據點.html')">攻佔據點</a></li>
  <h3 style="text-align: center;">《社群分館》</h3><hr class="a001">
      <li><a href="https://discord.gg/zVK75Uc2EF">Discord</a></li>
</ul><hr class="a001">
`;

// 自動填充到頁面中
document.addEventListener("DOMContentLoaded", function() {
    const nav = document.getElementById('mySidenav');
    if (nav) {
        nav.innerHTML = sidebarContent;
    }
});