// ［嵌入來源：(A標籤)］
//  {
//   A: '(A標籤)',
//   B: ``
// },
window.renderChartList = [
 {
  A: '(《臺東縣》第19屆第1次定期會-預算規模縮減)',
  B: `---
config:
  theme: base
  themeCSS: |
      text[font-size="-1px"] {
        fill: #76A5AF !important;
        text-anchor: middle;
        dominant-baseline: text-after-edge;
        transform: translateY(-6px);
      }
  xyChart:
    showDataLabel: true
  themeVariables:
    background: "#000000"
    xyChart:
      backgroundColor: "#1a1a1a"
      plotColorPalette: "#666666"
      titleColor: "#8E7CC3"
      xAxisLabelColor: "#76A5AF"
      yAxisLabelColor: "#76A5AF"
---
xychart-beta
    title "預算規模縮減"
    x-axis [92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108]
    bar [120.4, 121.7, 114.5, 121.4, 123.9, 133.3, 146.2, 182.4, 158.7, 155.7, 152.6, 154.0, 155.1, 160.1, 204.9, 225.2, 164.8]
`
},
  {
    A: '(台東Taitung（高雄、台北、上海、廣州、韓國、日本、新加坡、香港、紐西蘭）)',
    B: `---
config:
  theme: dark
---
mindmap
  ((台東<br>Taitung))
    高雄
    台北
    上海
    廣州
    韓國
    日本
    新加坡
    香港
    紐西蘭`
  }
];