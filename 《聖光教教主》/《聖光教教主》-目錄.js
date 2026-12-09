// sidebar.js
const sidebarContent = `
  <a href="https://swallow-234.github.io/swallow_234/%E5%85%AC%E4%BD%88%E6%AC%84">首頁</a>
  <ul><h1 style="text-align: center;">《永世今生》<br>審判將至</h1>
      <li><a onclick="changeIframe('《聖光教教主》-範本.html')">簡介</a></li><hr class="b005">
      <h3 style="text-align: center;">《監督審查》</h3><hr class="a001">
      <details><summary>手冊</summary>
          <li><a href="https://sites.google.com/view/swallow2359/%E5%80%89%E5%BA%AB/%E9%81%B8%E8%88%89%E7%AF%87">選舉篇</a></li>
          <li><a href="https://www.taiwanbuying.com.tw/about.asp">台灣採購公報網</a></li>
          <li><a href="https://mops.twse.com.tw/mops/web/index">公開資訊觀測站</a></li>
          <li><a href="https://ag.shuhao.idv.tw/content/ag/Default.aspx">台灣農業市場行情資料庫</a></li>
      <h4 style="text-align: center;">【中央政府】</h4><hr class="a001">
          <li><a href="https://judgment.judicial.gov.tw/FJUD/default.aspx">裁判書系統-裁判書查詢</a></li>
          <li><a href="https://law.moj.gov.tw/Index.aspx">全國法規資料庫</a></li>
          <li><a href="https://www.ly.gov.tw/Home/Index.aspx">立法院-全球資訊網</a></li>
          <li><a href="https://lis.ly.gov.tw/lglawc/lglawkm">立法院-法律系統-法條沿革</a></li>
          <li><a href="https://ivod.ly.gov.tw/Demand">立法院-議事轉播</a></li>
          <li><a href="https://ppg.ly.gov.tw/ppg/">立法院-議事暨公報</a></li>
          <li><a href="https://npl.ly.gov.tw/do/www/homePage">立法院-國會圖書館</a></li>
          <li><a href="https://lis.ly.gov.tw/budgetc/budgetkmout">立法院-預決算知識庫</a></li>
          <li><a href="https://www.cy.gov.tw/">監察院</a></li>
          <li><a href="https://ardata.cy.gov.tw/home">監察院-政治獻金公開查閱平臺</a></li>
          <li><a href="https://auditreport.audit.gov.tw/">審計部-預算報告</a></li>
          <li><a href="https://www.ey.gov.tw/Page/29F59CE082887C81">行政院-組織法</a></li>
          <li><a href="https://www.dgbas.gov.tw/Default.aspx">行政院-主計總處</a></li>
          <li><a href="https://www.stat.gov.tw/default.aspx">行政院-統計資訊網</a></li>
          <li><a href="https://www.stat.gov.tw/News.aspx?n=2716&sms=10980">工業及服務業受僱員工全年總薪資中位數及分布統計結果</a></li>
          <li><a href="https://www.stat.gov.tw/cp.aspx?n=2665">消費者物價指數及其年增率</a></li>
          <li><a href="https://www.dgpa.gov.tw/">行政院人事行政總處</a></li>
          <li><a href="https://www.nta.gov.tw/singlehtml/17?cntId=nta_7906_17">財政部-國債鐘資料</a></li>
          <li><a href="https://www.moi.gov.tw/cl.aspx?n=17437">內政部-列管統計項目</a></li>
          <li><a href="https://nsp.tcd.gov.tw/ngis/">國土規劃地理資訊系統</a></li>
          <li><a href="https://data.gov.tw/">政府資料開放平臺</a></li>
          <li><a href="https://www.ndc.gov.tw/Default.aspx">國家發展委員會</a></li>
          <li><a href="https://docmeet.moenv.gov.tw/IFDEWebBBS_MOENV/">環境部-會議議程、意見表及草案</a></li>
          <li><a href="https://www.mocs.gov.tw/pages/detail.aspx?Node=1043&Page=9449&Index=3">銓敘部-政府捐助(贈)之財團法人及轉投資事業彙整表</a></li>
          <li><a href="https://web.pcc.gov.tw/pis/">政府電子採購網</a></li>
          <li><a href="https://findbiz.nat.gov.tw/fts/query/QueryBar/queryInit.do">商工登記公示資料查詢服務</a></li>
          <li><a href="https://service.moea.gov.tw/EE502/NewPortal/">經濟部補助計畫入口網</a></li>
          <li><a href="https://www.etax.nat.gov.tw/etwmain/online-service/publicity-inquiry">財政部稅務入口網</a></li>
          <li><a href="https://gcis.nat.gov.tw/mainNew/index.jsp">全國商工行政服務入口網</a></li>
          <li><a href="https://aomp109.judicial.gov.tw/judbp/whd6k/WHD6K01.htm">法人及夫妻財產登記公告查詢</a></li>
      <h5 style="text-align: center;">行政院設下列各委員會</h5><hr class="a001">
          <li><a href="https://www.mac.gov.tw/">大陸委員會</a></li>
          <li><a href="https://www.feb.gov.tw/ch/index.jsp">金融監督管理委員會</a></li>
          <li><a href="https://www.hakka.gov.tw/chhakka/index">客家委員會</a></li>
          <li><a href="https://www.cip.gov.tw/zh-tw/index.html">原住民族委員會</a></li>
          <li><a href="https://www.oac.gov.tw/ch/index.jsp">海洋委員會</a></li>
          <li><a href="https://www.vac.gov.tw/mp-1.html">國軍退除役官兵輔導委員會</a></li>
          <li><a href="https://www.nstc.gov.tw/">國家科學及技術委員會</a></li>
          <li><a href="https://www.ndc.gov.tw/">國家發展委員會</a></li>
          <li><a href="https://www.ocac.gov.tw/ocac/">僑務委員會</a></li>
          <li><a href="https://www.pcc.gov.tw/">行政院公共工程委員會</a></li>
      <h5 style="text-align: center;">行政院設下列各部機關</h5><hr class="a001">
          <li><a href="https://www.cbc.gov.tw/tw/mp-1.html">中央銀行</a></li>
          <li><a href="https://www.moi.gov.tw/">內政部</a></li>
          <li><a href="https://www.lceb.gov.tw/">內政部-土地重劃工程處</a></li>
          <li><a href="https://www.cpu.edu.tw/">內政部-中央警察大學</a></li>
          <li><a href="https://www.nasc.gov.tw/">內政部-空中勤務總隊</a></li>
          <li><a href="https://www.abri.gov.tw/">內政部-建築研究所</a></li>
          <li><a href="https://www.nfa.gov.tw/cht/index.php?">內政部-消防署</a></li>
          <li><a href="https://www.nlsc.gov.tw/">內政部-國土測繪中心</a></li>
          <li><a href="https://www.nlma.gov.tw/">內政部-國土管理署</a></li>
          <li><a href="https://www.nps.gov.tw/">內政部-國家公園署</a></li>
          <li><a href="https://www.immigration.gov.tw/">內政部-移民署</a></li>
          <li><a href="https://www.npa.gov.tw/ch/index">內政部-警政署</a></li>
          <li><a href="https://www.moc.gov.tw/">文化部</a></li>
          <li><a href="https://www.mofa.gov.tw/">外交部</a></li>
          <li><a href="https://www.motc.gov.tw/ch/index">交通部及建設部</a></li>
          <li><a href="https://www.moenv.gov.tw/">環境部</a></li>
          <li><a href="https://www.moj.gov.tw/">法務部</a></li>
          <li><a href="https://www.mof.gov.tw/">財政部</a></li>
          <li><a href="https://www.npm.gov.tw/index.aspx?l=1">國立故宮博物院</a></li>
          <li><a href="https://www.mnd.gov.tw/">國防部</a></li>
          <li><a href="https://www.edu.tw/Default.aspx">教育部</a></li>
          <li><a href="https://www.mol.gov.tw/">勞動部</a></li>
          <li><a href="https://www.moea.gov.tw/Mns/populace/home/Home.aspx">經濟部</a></li>
          <li><a href="https://www.moea.gov.tw/MNS/cord/home/Home.aspx">經濟部綜合規劃司</a></li>
          <li><a href="https://www.moa.gov.tw/">農業部</a></li>
          <li><a href="https://moda.gov.tw/aboutus/functions/622">數位發展部</a></li>
          <li><a href="https://www.mohw.gov.tw/mp-1.html">衛生福利部</a></li>
          <li><a href="https://www.cec.gov.tw/">二級獨立機關-中央選舉委員會</a></li>
          <li><a href="https://www.ftc.gov.tw/internet/main/index.aspx">二級獨立機關-公平交易委員會</a></li>
          <li><a href="https://www.ncc.gov.tw/">二級獨立機關-國家通訊傳播委員會</a></li>
      <h4 style="text-align: center;">【地方政府】</h4><hr class="a001">
      <h5 style="text-align: center;">臺北市</h5><hr class="a001">
          <li><a href="https://www.gov.taipei/default.aspx">臺北市</a></li>
          <li><a href="https://www.gov.taipei/News.aspx?n=D07E52F0FF169E83&sms=4F76BD4E1FD15647">市長施政報告</a></li>
          <li><a href="https://www.gov.taipei/News_timeflow.aspx?n=0E791EFBDDAAAF80&sms=B53935F84114DE92">年度施政計畫</a></li>
          <li><a href="https://www.gov.taipei/News_Content.aspx?n=960289BB93A0C136&sms=2372642FC6EE4E18&s=760557EC52969119">機關工作報告</a></li>
          <li><a href="https://www.gov.taipei/News_Content.aspx?n=3F4A24FFD3BB6C27&sms=90B74587203F9061&s=1CD663620F101BB0">市政白皮書</a></li>
          <li><a href="https://www.tcc.gov.tw/">臺北市議會</a></li>
          <li><a href="https://www.tcc.gov.tw/MeetingMinutes.aspx?n=13534&kind=2">會議紀錄</a></li>
          <li><a href="https://live.tcc.gov.tw/iSharePortalWeb/User/VideoList.aspx?category=4">議事影音</a></li>
          <li><a href="https://www.tcc.gov.tw/News_Link.aspx?n=13668&sms=12318">預決算查詢</a></li>
          <li><a href="https://laws.gov.taipei/Law/">主管法規</a></li>
      <h5 style="text-align: center;">新北市</h5><hr class="a001">
          <li><a href="https://www.ntpc.gov.tw/ch/index.jsp">新北市</a></li>
          <li><a href="https://www.rde.ntpc.gov.tw/home.jsp?id=c20ffc1064376a3a">市長施政報告</a></li>
          <li><a href="https://www.rde.ntpc.gov.tw/home.jsp?id=703cd03eb5e556a0">年度施政計畫</a></li>
          <li><a href="https://www.rde.ntpc.gov.tw/home.jsp?id=c5de478ccbdd4431">機關工作報告</a></li>
          <li><a href="https://wedid.ntpc.gov.tw/">施政成果</a></li>
          <li><a href="https://www.ntp.gov.tw/index">市議會</a></li>
          <li><a href="https://bms.ntp.gov.tw/NewTCAV/BillQuery/BillQueryForCouncil.html">會議紀錄</a></li>
          <li><a href="https://vod.ntp.gov.tw/VodCloud/index.htm">議事影音</a></li>
          <li><a href="https://ntpbook.ntp.gov.tw/Home/Home/IndexByMJ">議事錄系統</a></li>
          <li><a href="https://www.ntp.gov.tw/news03?lang=&program=127">預決算查詢</a></li>
          <li><a href="https://web.law.ntpc.gov.tw/">主管法規</a></li>
      <h5 style="text-align: center;">桃園市</h5><hr class="a001">
          <li><a href="https://www.tycg.gov.tw/ch/index.jsp">桃園市</a></li>
          <li><a href="https://www.tycg.gov.tw/News.aspx?n=95&sms=7921&_CSN=615">市長施政報告</a></li>
          <li><a href="https://reiso.tycg.gov.tw/">年度施政報告</a></li>
          <li><a href="https://www.tycg.gov.tw/cp.aspx?n=14962">機關工作報告</a></li>
          <li><a href="https://www.tycg.gov.tw/News.aspx?n=101&sms=7925">市政會議紀錄</a></li>
          <li><a href="https://www.tycc.gov.tw/TC/index.aspx">市議會</a></li>
          <li><a href="https://www.tycc.gov.tw/TC/meeting.aspx?mid=41">會議紀錄</a></li>
          <li><a href="https://www.tycc.gov.tw/TC//LiveVideo/video.aspx?mid=85">議事影音</a></li>
          <li><a href="https://www.tycc.gov.tw/TC/file.aspx?mid=59">預決算查詢</a></li>
          <li><a href="https://law.tycg.gov.tw/">主管法規</a></li>
      <h5 style="text-align: center;">臺中市</h5><hr class="a001">
          <li><a href="https://www.taichung.gov.tw/">臺中市</a></li>
          <li><a href="https://www.taichung.gov.tw/10005/Lpsimplelist">市長施政報告</a></li>
          <li><a href="https://www.taichung.gov.tw/580201/Lpsimplelist">年度施政報告</a></li>
          <li><a href="https://www.taichung.gov.tw/2211421/Lpsimplelist">年度施政計畫</a></li>
          <li><a href="https://www.taichung.gov.tw/8868/1228753/1891719/1891735/post">白皮書</a></li>
          <li><a href="https://www.rdec.taichung.gov.tw/12047/12142/12189/12201/12204/">機關工作報告</a></li>
          <li><a href="https://www.tccc.gov.tw/main.asp">市議會</a></li>
          <li><a href="https://www.tccc.gov.tw/main.asp?uno=58">會議紀錄</a></li>
          <li><a href="https://agenda-vod.tccc.gov.tw/v2_index.asp">議事影音</a></li>
          <li><a href="https://www.tccc.gov.tw/main.asp?uno=54&cno=33">預決算查詢</a></li>
          <li><a href="https://lawsearch.taichung.gov.tw/GLRSout/index.aspx">主管法規</a></li>
      <h5 style="text-align: center;">臺南市</h5><hr class="a001">
          <li><a href="https://www.tainan.gov.tw/">臺南市</a></li>
          <li><a href="https://www.tainan.gov.tw/News.aspx?n=5040&sms=9988">市長施政報告</a></li>
          <li><a href="https://www.tainan.gov.tw/News.aspx?n=4971&sms=13726">年度施政計畫</a></li>
          <li><a href="https://www.tainan.gov.tw/News.aspx?n=4975&sms=13709">年度施政報告</a></li>
          <li><a href="https://www.tainan.gov.tw/News.aspx?n=4976&sms=13707">機關工作報告</a></li>
          <li><a href="https://www.tainan.gov.tw/cp.aspx?n=15554">白皮書</a></li>
          <li><a href="https://www.tncc.gov.tw/">市議會</a></li>
          <li><a href="https://www.tncc.gov.tw/mtrecordlist.asp?orcaid=DCF819D7-D2F8-449B-AD87-59005E51F6A6">會議紀錄</a></li>
          <li><a href="https://www.tncc.gov.tw/councilmovielist.asp?orcaid=EF1DC98A-A077-4EEA-9687-DE0113752A11">議事影音</a></li>
          <li><a href="https://www.tncc.gov.tw/motion1.asp">議案檢索</a></li>
          <li><a href="https://www.tncc.gov.tw/2019/pur.asp?nsub=T00000">預決算查詢</a>2020/08/28截止</li>
          <li><a href="https://www.tainan.gov.tw/cl.aspx?n=2279">預決算查詢</a></li>
          <li><a href="https://law01.tainan.gov.tw/glrsnewsout/">主管法規</a></li>
      <h5 style="text-align: center;">高雄市</h5><hr class="a001">
          <li><a href="https://www.kcg.gov.tw/Default.aspx">高雄市</a></li>
          <li><a href="https://rdec.kcg.gov.tw/News.aspx?n=F835EB29935A8D53&sms=107F21EACEE9517F">市長施政報告</a></li>
          <li><a href="https://rdec.kcg.gov.tw/cp.aspx?n=4C6C20CC5CB18A7E">年度施政計畫</a></li>
          <li><a href="https://rdec.kcg.gov.tw/News_Content.aspx?n=67A126B7C6056699&sms=EF25EBDBD3E83D15&s=6905E3B474F72BBF">年度施政報告</a></li>
          <li><a href="https://rdec.kcg.gov.tw/News_Content.aspx?n=1E73ABEB0D5A3023&sms=F87784C894F1B304&s=836EAFEF233E7FC6">機關工作報告</a></li>
          <li><a href="https://cissearch.kcc.gov.tw/Index.aspx">市議會</a></li>
          <li><a href="https://cissearch.kcc.gov.tw/System/MeetingRecord/Default.aspx">會議紀錄</a></li>
          <li><a href="https://cissearch.kcc.gov.tw/System/Bulletin/Default.aspx">議事資料查詢</a></li>
          <li><a href="https://ivod.kcc.gov.tw/member">議事影音</a></li>
          <li><a href="https://www.kcc.gov.tw/News.aspx?n=163&sms=9041">預決算查詢</a></li>
          <li><a href="https://outlaw.kcg.gov.tw/index.aspx">主管法規</a></li>
      <h5 style="text-align: center;">基隆市</h5><hr class="a001">
          <li><a href="https://www.klcg.gov.tw/">基隆市</a></li>
          <li><a href="https://www.klcg.gov.tw/tw/klcg1/3210.html">市長施政報告|年度施政計畫|年度施政報告|機關工作報告</a></li>
          <li><a href="https://www.kmc.gov.tw/">市議會</a></li>
          <li><a href="https://www.kmc.gov.tw/index.php/ac/pe">會議紀錄</a></li>
          <li><a href="https://vod.kmc.gov.tw/stream.php">議事影音</a></li>
          <li><a href="https://www.kmc.gov.tw/kmcweb/#/acc1">預決算查詢</a></li>
          <li><a href="https://exlaw.klcg.gov.tw/">主管法規</a></li>
      <h5 style="text-align: center;">新竹市</h5><hr class="a001">
          <li><a href="https://www.hccg.gov.tw/hccg/index">新竹市</a></li>
          <li><a href="https://www.hccg.gov.tw/hccg/index">新竹市</a></li>
          <li><a href="https://www.hccg.gov.tw/hccg/app/fileDownload/list?id=30522">市長施政報告</a></li>
          <li><a href="https://www.hccg.gov.tw/hccg/app/fileDownload/list?id=30520">年度施政計畫</a></li>
          <li><a href="https://www.hccg.gov.tw/hccg/app/folder/215">年度施政報告</a></li>
          <li><a href="https://www.hccg.gov.tw/hccg/app/folder/215">機關工作報告</a></li>
          <li><a href="https://www.hsinchu-cc.gov.tw/TC/index.aspx">市議會</a></li>
          <li><a href="https://www.hsinchu-cc.gov.tw/tc/information.aspx?mid=46#">會議紀錄</a></li>
          <li><a href="https://www.hsinchu-cc.gov.tw/tc/meetingVideo.aspx?mid=85">議事影音</a></li>
          <li><a href="https://www.hsinchu-cc.gov.tw/tc/file.aspx?mid=117&id=118">預決算查詢</a></li>
          <li><a href="https://law.hccg.gov.tw/">主管法規</a></li>
      <h5 style="text-align: center;">嘉義市</h5><hr class="a001">
          <li><a href="https://www.chiayi.gov.tw/">嘉義市</a></li>
          <li><a href="https://www.chiayi.gov.tw/News.aspx?n=939&sms=9368">市長施政報告</a></li>
          <li><a href="https://it.chiayi.gov.tw/News.aspx?n=4941&sms=12466">年度施政計畫</a></li>
          <li><a href="https://it.chiayi.gov.tw/News.aspx?n=4942&sms=12467">年度施政報告</a></li>
          <li><a href="https://www.chiayi.gov.tw/News.aspx?n=449&sms=9226">市政會議紀錄</a></li>
          <li><a href="https://www.cycc.gov.tw/Default.aspx">市議會</a></li>
          <li><a href="https://www.cycc.gov.tw/web/AnnF/listAnnounce.aspx?c0=4769">會議紀錄</a></li>
          <li><a href="https://www.cycc.gov.tw/web/Media/listMedia.aspx?c0=3715">議事影音</a></li>
          <li><a href="https://account.chiayi.gov.tw/cl.aspx?n=79">預決算查詢</a></li>
          <li><a href="https://law.chiayi.gov.tw/">主管法規</a></li>
      <h5 style="text-align: center;">新竹縣</h5><hr class="a001">
          <li><a href="https://www.hsinchu.gov.tw/">新竹縣</a></li>
          <li><a href="https://www.hsinchu.gov.tw/News.aspx?n=143&sms=8700">縣長施政報告</a></li>
          <li><a href="https://www.hsinchu.gov.tw/News.aspx?n=140&sms=8597">年度施政計畫</a></li>
          <li><a href="https://www.hsinchu.gov.tw/News.aspx?n=391&sms=8747">年度施政報告</a></li>
          <li><a href="https://www.hsinchu.gov.tw/News.aspx?n=144&sms=8701">機關工作報告</a></li>
          <li><a href="https://www.hcc.gov.tw/index">縣議會</a></li>
          <li><a href="https://www.hcc.gov.tw/record?lang=&program=195">會議紀錄</a></li>
          <li><a href="https://webpage-ott2b.cdn.hinet.net/webpage/vod?contentProvider=hcc">議事影音</a></li>
          <li><a href="https://www.hcc.gov.tw/downloads?lang=&program=201">預決算查詢</a></li>
          <li><a href="https://hclaw.hsinchu.gov.tw/law/">主管法規</a></li>
      <h5 style="text-align: center;">苗栗縣</h5><hr class="a001">
          <li><a href="https://www.miaoli.gov.tw/">苗栗縣</a></li>
          <li><a href="https://www.miaoli.gov.tw/News_photo.aspx?n=269&sms=9454">縣長施政報告</a></li>
          <li><a href="https://www.miaoli.gov.tw/News.aspx?n=322&sms=9480&_CSN=6">年度施政計畫</a></li>
          <li><a href="https://www.miaoli.gov.tw/News_photo2.aspx?n=274&sms=9458">年度施政報告</a></li>
          <li><a href="https://www.miaoli.gov.tw/News.aspx?n=322&sms=9480&_CSN=6">機關工作報告</a></li>
          <li><a href="https://www.miaoli.gov.tw/News_photo2.aspx?n=276&sms=9460">縣政會議紀錄</a></li>
          <li><a href="https://www.mcc.gov.tw/index.php">縣議會</a></li>
          <li><a href="https://www.mcc.gov.tw/iframcirculated_list.php?menu=1765&typeid=2626">會議紀錄</a></li>
          <li><a href="https://webpage-ott2b.cdn.hinet.net/webpage/vod?contentProvider=mcc">議事影音</a></li>
          <li><a href="https://www.mcc.gov.tw/iframcirculated_list.php?menu=29&typeid=2575">預決算查詢</a></li>
          <li><a href="https://www.miaoli.gov.tw/News.aspx?n=322&sms=9480&_CSN=2">主管法規</a></li>
      <h5 style="text-align: center;">彰化縣</h5><hr class="a001">
          <li><a href="https://www.chcg.gov.tw/ch2/index.aspx">彰化縣</a></li>
          <li><a href="https://www.chcg.gov.tw/DTO/planning/07other/other01_list.aspx?topsn=303">縣長施政報告</a></li>
          <li><a href="https://planning.chcg.gov.tw/07other/other01_list.aspx?topsn=328">年度施政計畫</a></li>
          <li><a href="https://general.chcg.gov.tw/07other/other01_list.aspx?topsn=6081">機關工作報告</a></li>
          <li><a href="https://www.chcc.gov.tw/">縣議會</a></li>
          <li><a href="https://www.chcc.gov.tw/schedule_meeting/index.aspx?Parser=99,7,175">會議紀錄</a></li>
          <li><a href="https://www.youtube.com/channel/UCNWh1ZPg_dkTiDSitjVLrrQ/videos">議事影音</a></li>
          <li><a href="https://www.chcc.gov.tw/proceedings/index.aspx?Parser=99,7,174,168">會議紀錄檢索</a></li>
          <li><a href="https://www.chcc.gov.tw/form/index.aspx?Parser=3,3,147">預決算查詢</a></li>
          <li><a href="https://lawsearch.chcg.gov.tw/GLRSNEWSOUT/">主管法規</a></li>
      <h5 style="text-align: center;">南投縣</h5><hr class="a001">
          <li><a href="https://www.nantou.gov.tw/big5/index.php">南投縣</a></li>
          <li><a href="https://www.nantou.gov.tw/big5/bureau/download.php?dptid=376480000au210000&cid=1085">縣長施政報告</a></li>
          <li><a href="https://www.nantou.gov.tw/big5/bureau/download.php?dptid=376480000au210000&cid=1086">年度施政計畫</a></li>
          <li><a href="https://www.nantou.gov.tw/big5/bureau/download.php?dptid=376480000au210000&cid=2052">年度施政報告</a></li>
          <li><a href="https://www.nantou.gov.tw/big5/bureau/download.php?dptid=376480000au210000&cid=1874">機關工作報告</a></li>
          <li><a href="https://paper.nantou.gov.tw/">縣政公報</a></li>
          <li><a href="https://www.ntcc.gov.tw/index.aspx">縣議會</a></li>
          <li><a href="https://www.ntcc.gov.tw/tw/meeting/index.aspx">會議紀錄</a></li>
          <li><a href="https://www.youtube.com/channel/UCSylXMliCfhIWaO-zgCCaWA/videos">議事影音</a></li>
          <li><a href="https://www.nantou.gov.tw/big5/bureau/download.php?dptid=376480000AU230000&catetype=01&cid=110">預決算查詢</a></li>
          <li><a href="https://glrs.nantou.gov.tw/glrsout/">主管法規</a></li>
      <h5 style="text-align: center;">雲林縣</h5><hr class="a001">
          <li><a href="https://www.yunlin.gov.tw/">雲林縣</a></li>
          <li><a href="https://www.yunlin.gov.tw/News.aspx?n=1370&sms=9715">縣長施政報告</a></li>
          <li><a href="https://planning.yunlin.gov.tw/News.aspx?n=11285&sms=17824">年度施政計畫</a></li>
          <li><a href="https://ach.yunlin.gov.tw/people/index.aspx?Parser=99,3,23">年度施政報告</a></li>
          <li><a href="https://www.yunlin.gov.tw/News.aspx?n=1369&sms=9714">縣政白皮書</a></li>
          <li><a href="https://www.ylcc.gov.tw/Default.aspx">縣議會</a></li>
          <li><a href="https://www.ylcc.gov.tw/News.aspx?n=22141&sms=21666">會議紀錄</a></li>
          <li><a href="http://msr.ylcc.gov.tw/portal/video_G.php">議事影音</a></li>
          <li><a href="https://accounting.yunlin.gov.tw/News.aspx?n=1100&sms=9562">預決算查詢</a></li>
          <li><a href="https://law.yunlin.gov.tw/">主管法規</a></li>
      <h5 style="text-align: center;">嘉義縣</h5><hr class="a001">
          <li><a href="https://www.cyhg.gov.tw/Default.aspx">嘉義縣</a></li>
          <li><a href="https://www.cyhg.gov.tw/cp.aspx?n=13241">縣長施政報告</a></li>
          <li><a href="https://www.cyhg.gov.tw/News.aspx?n=1215&sms=12647">年度施政計畫|年度施政報告</a></li>
          <li><a href="https://www.cyhg.gov.tw/News.aspx?n=1221&sms=12641">機關工作報告</a></li>
          <li><a href="https://www.cyhg.gov.tw/News.aspx?n=1780&sms=15175">縣政白皮書</a></li>
          <li><a href="https://www.cyscc.gov.tw/">縣議會</a></li>
          <li><a href="https://www.cyscc.gov.tw/News_Toggle/54/">會議紀錄</a></li>
          <li><a href="https://www.cyscc.gov.tw/News/61/">議事影音</a></li>
          <li><a href="https://accounting.cyhg.gov.tw/cl.aspx?n=13831">預決算查詢</a></li>
          <li><a href="https://www.cyhg.gov.tw/News.aspx?n=1214&sms=12648">主管法規</a></li>
      <h5 style="text-align: center;">屏東縣</h5><hr class="a001">
          <li><a href="https://www.pthg.gov.tw/Default.aspx">屏東縣</a></li>
          <li><a href="https://www.pthg.gov.tw/Cus_PublicInfo_List.aspx?pptype=9&n=30EF733D5002474E&sms=7EC2EEBE5846FEF9">縣長施政報告|年度施政計畫|年度施政報告|機關工作報告</a></li>
          <li><a href="https://www.ptcc.gov.tw/websites/www.ptcc.gov.tw/welcome/welcome1/">縣議會</a></li>
          <li><a href="https://www.ptcc.gov.tw/?Page=Schedule&Guid=0fbef497-8774-a8d4-aaad-417f7831b0ee">會議紀錄</a></li>
          <li><a href="http://211.23.234.98/mod/front/">議事影音</a></li>
          <li><a href="https://www.pthg.gov.tw/Cus_PublicInfo_List.aspx?pptype=5&n=28FB9E6C4558B72E&sms=7EC2EEBE5846FEF9">預決算查詢</a></li>
          <li><a href="https://ptlaw.pthg.gov.tw/">主管法規</a></li>
      <h5 style="text-align: center;">宜蘭縣</h5><hr class="a001">
          <li><a href="https://www.e-land.gov.tw/Default.aspx">宜蘭縣</a></li>
          <li><a href="https://www.e-land.gov.tw/cp.aspx?n=9241">縣長施政報告|年度施政計畫|機關工作報告</a></li>
          <li><a href="https://www.e-land.gov.tw/News.aspx?n=7920&sms=12296">年度施政報告</a></li>
          <li><a href="https://www.e-land.gov.tw/News.aspx?n=9166&sms=12297">縣政會議紀錄</a></li>
          <li><a href="https://www.ilcc.gov.tw/IlccHome.aspx">縣議會</a></li>
          <li><a href="https://www.ilcc.gov.tw/C0001.aspx">會議紀錄</a></li>
          <li><a href="https://mod.ilcc.gov.tw/mod/front2016/vod_show_pic_list.asp">議事影音</a></li>
          <li><a href="https://www.e-land.gov.tw/OpenData_Default.aspx?n=9929&sms=0&data=12327&sort=2">預決算查詢</a></li>
          <li><a href="https://www.ilcc.gov.tw/H0091.aspx">主管法規</a></li>
      <h5 style="text-align: center;">花蓮縣</h5><hr class="a001">
          <li><a href="https://www.hl.gov.tw/">花蓮縣</a></li>
          <li><a href="https://rarp.hl.gov.tw/workreport/workreport.asp">縣長施政報告</a></li>
          <li><a href="https://www.hl.gov.tw/News.aspx?n=34222&sms=26276">年度施政計畫</a></li>
          <li><a href="https://www.hl.gov.tw/News_link2.aspx?n=32832&sms=25863">年度施政報告</a></li>
          <li><a href="https://ca.hl.gov.tw/List/8af48fb033d84840b16140a89d783d15">機關工作報告</a></li>
          <li><a href="https://www.hlcc.gov.tw/index.php">縣議會</a></li>
          <li><a href="https://www.hlcc.gov.tw/meeting_book_search.php">會議紀錄</a></li>
          <li><a href="https://www.hlcc.gov.tw/video_1.php#area1">議事影音</a></li>
          <li><a href="https://glrs.hl.gov.tw/glrsout/index.aspx">主管法規</a></li>
          <li><a href="https://as.hl.gov.tw/List_sp/0c9cde4096e14a83bc3535d68da539b1">預決算查詢</a></li>
      <h5 style="text-align: center;">臺東縣</h5><hr class="a001">
          <li><a href="https://www.taitung.gov.tw/">臺東縣</a></li>
          <li><a href="https://www.taitung.gov.tw/News.aspx?n=13365&sms=12649">縣長施政報告</a></li>
          <li><a href="https://www.taitung.gov.tw/News.aspx?n=13364&sms=12648">年度施政計畫</a></li>
          <li><a href="https://www.taitung.gov.tw/News.aspx?n=13366&sms=12723">機關工作報告</a></li>
          <li><a href="https://www.taitungcc.gov.tw/index">縣議會</a></li>
          <li><a href="https://www.taitungcc.gov.tw/1/meeting">會議紀錄</a></li>
          <li><a href="https://www.youtube.com/@%E8%87%BA%E6%9D%B1%E7%B8%A3%E8%AD%B0%E6%9C%83">議事影音</a></li>
          <li><a href="https://law.taitung.gov.tw/">主管法規</a></li>
          <li><a href="https://www.taitung.gov.tw/News.aspx?n=13382&sms=12660">預決算查詢</a></li>
      <h5 style="text-align: center;">澎湖縣</h5><hr class="a001">
          <li><a href="https://www.penghu.gov.tw/ch/index.jsp">澎湖縣</a></li>
          <li><a href="https://www.penghu.gov.tw/ch/home.jsp?id=10051">縣長施政報告|年度施政報告</a></li>
          <li><a href="http://www.phcouncil.gov.tw/">議會</a></li>
          <li><a href="https://96405704-my.sharepoint.com/personal/penghucc_96405704_onmicrosoft_com1/_layouts/15/onedrive.aspx?id=%2Fpersonal%2Fpenghucc%5F96405704%5Fonmicrosoft%5Fcom1%2FDocuments%2F%E6%9C%83%E8%AD%B0%E7%B4%80%E9%8C%84&ga=1">會議紀錄</a></li>
          <li><a href="https://www.youtube.com/@penghucc/playlists">議事影音</a></li>
          <li><a href="https://www.penghu.gov.tw/ch/home.jsp?id=10334">主管法規</a></li>
          <li><a href="https://www.penghu.gov.tw/ch/home.jsp?id=10077">預決算查詢</a></li>
      <h5 style="text-align: center;">金門縣</h5><hr class="a001">
          <li><a href="https://www.kinmen.gov.tw/Default.aspx">金門縣</a></li>
          <li><a href="https://www.kinmen.gov.tw/News.aspx?n=64DB5EA5F8C07F5D&sms=E4648578D797B924">縣長施政報告|年度施政報告</a></li>
          <li><a href="https://www.kinmen.gov.tw/News.aspx?n=E970EE38CEF23116&sms=E4648578D797B924">年度施政計畫.</a></li>
          <li><a href="https://kmtd.kinmen.gov.tw/Content_List.aspx?n=BABE787738629563">機關工作報告</a></li>
          <li><a href="https://kmtd.kinmen.gov.tw/Content_List.aspx?n=DF4A94575400880F">縣政白皮書</a></li>
          <li><a href="https://kccad.kinmen.gov.tw/Content_List.aspx?n=701C1523FC5F7341">縣政會議紀錄</a></li>
          <li><a href="https://agenda.kmcc.gov.tw/">縣議會</a></li>
          <li><a href="https://agenda.kmcc.gov.tw/CouncilManage/AgendaMinutes">會議紀錄</a></li>
          <li><a href="https://www.youtube.com/channel/UCssU97D8roqOPbnU4I-OsOw/videos">議事影音</a></li>
          <li><a href="https://www.kinmen.gov.tw/Content_List.aspx?n=E8A939ACC4E8EE3A">預決算查詢</a></li>
          <li><a href="https://law.kinmen.gov.tw/index.aspx">主管法規</a></li>
      <h5 style="text-align: center;">連江縣</h5><hr class="a001">
          <li><a href="https://www.matsu.gov.tw/">連江縣</a></li>
          <li><a href="https://www.matsu.gov.tw/chhtml/downloadclass/371030000A/616">縣長施政報告</a></li>
          <li><a href="https://www.matsu.gov.tw/chhtml/Downloadclass/371030000A/609?cclassid=40">年度施政報告</a></li>
          <li><a href="https://www.matsu.gov.tw/chhtml/download/371030000A/2615">機關工作報告</a></li>
          <li><a href="https://www.matsu.gov.tw/chhtml/newslist/371030000A/2652">縣政白皮書</a></li>
          <li><a href="https://www.matsu.gov.tw/chhtml/downloadclass/371030000A/617">縣政會議紀錄</a></li>
          <li><a href="https://client.matsu.idv.tw/gov/council/">縣議會</a></li>
          <li><a href="https://client.matsu.idv.tw/gov/council/record.html">會議紀錄</a></li>
          <li><a href="https://client.matsu.idv.tw/gov/council/video.html">議事影音</a></li>
          <li><a href="https://law.matsu.gov.tw/">主管法規</a></li>
          <li><a href="https://www.matsu.gov.tw/chhtml/downloadclass/371030000A0012/2025">預決算查詢</a></li>
      </details>
      <h3 style="text-align: center;">《審判日誌》</h3><hr class="a001">
          <details><summary>日誌清單</summary>
          <li><a onclick="changeIframe('網址')">[事件]待更新...</a></li>
          <li><a onclick="changeIframe('網址')">[事件]待更新...</a></li>
          <li><a onclick="changeIframe('')">.</a></li>
          </details>
      <h3 style="text-align: center;">《公眾人物》</h3><hr class="a001">
          <details><summary>人物清單</summary>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-總瀏覽.html')">總瀏覽</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-永夜暗夜_1997-08-24.html')">永夜暗夜_1997-08-24</a></li>
          <li>---------☯---------</li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-陳儀君_1973-07-02.html')">陳儀君_1973-07-02</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-劉哲彰_0000-00-00.html')">劉哲彰_0000-00-00</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-陳乃瑜_1982-02-26.html')">陳乃瑜_1982-02-26</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-黃心華_0000-00-00.html')">黃心華_0000-00-00</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-陳韋任_0000-00-00.html')">陳韋任_0000-00-00</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-游皓麟_0000-00-00.html')">游皓麟_0000-00-00</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-張柏詠_0000-00-00.html')">張柏詠_0000-00-00</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-邸聖德_0000-00-00.html')">邸聖德_0000-00-00</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-張佑輔_1977-09-03.html')">張佑輔_1977-09-03</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-游貫中_0000-00-00.html')">游貫中_0000-00-00</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-林玉婷_0000-00-00.html')">林玉婷_0000-00-00</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-黃宏成台灣阿成世界偉人財神總統_1968-03-20.html')">黃宏成台灣阿成世界偉人財神總統_1968-03-20</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-陳愷璜_1960-01-30.html')">陳愷璜_1960-01-30</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-王美惠_1965-04-15.html')">王美惠_1965-04-15</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-高虹安_1984-01-25.html')">高虹安_1984-01-25</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-莊競程_1980-12-22.html')">莊競程_1980-12-22</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-何志勇_1980-01-23.html')">何志勇_1980-01-23</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-謝國樑_1975-10-05.html')">謝國樑_1975-10-05</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-童子瑋_1986-12-05.html')">童子瑋_1986-12-05</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-王忠銘_1958-02-27.html')">王忠銘_1958-02-27</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-曹爾元_0000-00-00.html')">曹爾元_0000-00-00</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-洪和成_0000-00-00.html')">洪和成_0000-00-00</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-張國威_0000-00-00.html')">張國威_0000-00-00</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-陳玉珍_1973-10-29.html')">陳玉珍_1973-10-29</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-黃世團_1951-00-00.html')">黃世團_1951-00-00</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-李文良_0000-00-00.html')">李文良_0000-00-00</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-梁文韜_1968-00-00.html')">梁文韜_1968-00-00</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-張火木_0000-00-00.html')">張火木_0000-00-00</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-吳淑瑾_1957-00-00.html')">吳淑瑾_1957-00-00</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-陳盡川_0000-00-00.html')">陳盡川_0000-00-00</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-許智富_0000-00-00.html')">許智富_0000-00-00</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-周倪安_1972-10-07.html')">周倪安_1972-10-07</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-陳振中_1963-01-11.html')">陳振中_1963-01-11</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-葉竹林_1962-01-06.html')">葉竹林_1962-01-06</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-吳秀華_1973-05-01.html')">吳秀華_1973-05-01</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-陳瑩_1972-11-15.html')">陳瑩_1972-11-15</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-王志偉_0000-00-00.html')">王志偉_0000-00-00</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-李吳穎智_0000-00-00.html')">李吳穎智_0000-00-00</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-羅佩秦_0000-00-00.html')">羅佩秦_0000-00-00</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-魏嘉賢_1978-07-13.html')">魏嘉賢_1978-07-13</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-張峻_1974-03-03.html')">張峻_1974-03-03</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-游淑貞_0000-00-00.html')">游淑貞_0000-00-00</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-陳宏毅_0000-00-00.html')">陳宏毅_0000-00-00</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-吳宗憲_1971-09-27.html')">吳宗憲_1971-09-27</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-林國漳_1968-12-10.html')">林國漳_1968-12-10</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-蘇清泉_1957-08-05.html')">蘇清泉_1957-08-05</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-周春米_1966-11-01.html')">周春米_1966-11-01</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-蔡易餘_1981-03-14.html')">蔡易餘_1981-03-14</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-吳品叡_0000-00-00.html')">吳品叡_0000-00-00</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-吳炳輝_1967-12-01.html')">吳炳輝_1967-12-01</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-張嘉郡_1981-01-10.html')">張嘉郡_1981-01-10</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-林佳瑜_1959-04-06.html')">林佳瑜_1959-04-06</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-劉建國_1969-03-09.html')">劉建國_1969-03-09</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-温世政_0000-00-00.html')">温世政_0000-00-00</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-許淑華_1975-10-15.html')">許淑華_1975-10-15</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-陳重嘉_0000-00-00.html')">陳重嘉_0000-00-00</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-陳素月_1966-01-18.html')">陳素月_1966-01-18</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-魏平政_1969-00-00.html')">魏平政_1969-00-00</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-邱建富_1960-11-29.html')">邱建富_1960-11-29</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-陳品安_1984-09-20.html')">陳品安_1984-09-20</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-鍾東錦_1963-01-02.html')">鍾東錦_1963-01-02</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-朱定瑀_0000-00-00.html')">朱定瑀_0000-00-00</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-鄭朝方_1980-02-19.html')">鄭朝方_1980-02-19</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-徐欣瑩_1972-04-23.html')">徐欣瑩_1972-04-23</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-張靜_0000-00-00.html')">張靜_0000-00-00</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-王肇民_0000-00-00.html')">王肇民_0000-00-00</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-賴瑞隆_1973-11-15.html')">賴瑞隆_1973-11-15</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-柯志恩_1962-04-29.html')">柯志恩_1962-04-29</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-洪方隆_0000-00-00.html')">洪方隆_0000-00-00</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-蕭燐洪_0000-00-00.html')">蕭燐洪_0000-00-00</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-謝龍介_1961-10-03.html')">謝龍介_1961-10-03</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-陳亭妃_1974-07-19.html')">陳亭妃_1974-07-19</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-葉人文_1988-07-07.html')">葉人文_1988-07-07</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-何欣純_1973-12-18.html')">何欣純_1973-12-18</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-洪麗華_1961-11-23.html')">洪麗華_1961-11-23</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-江啟臣_1972-03-02.html')">江啟臣_1972-03-02</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-張善政_1954-06-24.html')">張善政_1954-06-24</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-黃世杰_1979-01-05.html')">黃世杰_1979-01-05</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-蘇巧慧_1976-04-05.html')">蘇巧慧_1976-04-05</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-蘇輝湟_0000-00-00.html')">蘇輝湟_0000-00-00</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-李四川_1958-02-01.html')">李四川_1958-02-01</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-郭璽_1958-08-31.html')">郭璽_1958-08-31</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-蕭文乾_1974-09-27.html')">蕭文乾_1974-09-27</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-沈伯洋_1982-06-07.html')">沈伯洋_1982-06-07</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-唐新民_1950-12-25.html')">唐新民_1950-12-25</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-蔣萬安_1978-12-26.html')">蔣萬安_1978-12-26</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-林瑞祥_0000-12-25.html')">林瑞祥_0000-12-25</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-邱臣遠_1981-12-11.html')">邱臣遠_1981-12-11</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-戴于文_0000-00-00.html')">戴于文_0000-00-00</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-張啓楷_1962-12-21.html')">張啓楷_1962-12-21</a></li>
          <li><a onclick="changeIframe('倉庫/清單/公眾人物-吳怡農_1980-12-31.html')">吳怡農_1980-12-31</a></li>
          </details>
      <h3 style="text-align: center;">《主管機關》</h3><hr class="a001">
          <details><summary>部門清單</summary>
          <li><a onclick="changeIframe('../《啊呆小破棧》/《圓桌廳堂》.html')">總瀏覽</a></li>
          <li>---------☯---------</li>
          <li>《臺東縣》20190508縣長施政總報告-簡報版</a></li>
          <li><a onclick="changeIframe('')">.</a></li>
          </details>
      <h3 style="text-align: center;">《專案整理》</h3><hr class="a001">
          <details><summary>整理清單</summary>
          <li><a onclick="changeIframe('倉庫/《專案整理》.html')">總瀏覽</a></li>
          <li>---------☯---------</li>
          <li><a onclick="changeIframe('倉庫/清單/專案整理-萊克多巴胺.html')">萊克多巴胺</a></li>
          <li><a onclick="changeIframe('')">.</a></li>
          </details>
  </ul><hr class="a001">
`;

// 自動填充到頁面中
document.addEventListener("DOMContentLoaded", function() {
    const nav = document.getElementById('mySidenav');
    if (nav) {
        nav.innerHTML = sidebarContent;
    }
});