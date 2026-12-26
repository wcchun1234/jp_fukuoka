const hotels = [
  {name:"APA Hotel 博多站前 4 丁目",jp:"アパホテル〈博多駅前4丁目〉",address:"福岡市博多区博多駅前4-10-15",tel:"+81924142800",stay:"12/27 – 12/30",out:"10:00",walk:"博多站步行約 4 分鐘",site:"https://www3.apahotel.com/hotel/kyushu-okinawa/fukuoka/hakata-ekimae/",note:"早餐 06:30–10:00，最後入場 09:30。預購 ¥1,400／位，即場 ¥1,600。"},
  {name:"Quintessa Hotel 渡邊通",jp:"クインテッサホテル福岡渡辺通 Comic&Books",address:"福岡市中央区清川2-6-23",tel:"+81924011211",stay:"12/30 – 1/2",out:"11:00",walk:"渡邊通站步行約 9 分鐘",site:"https://quintessahotels.com/fukuoka-watanabedori/en/",note:"Comic&Books 設漫畫閱讀空間同浴場。"}
];
const links = {
  airport:"https://www.fukuoka-airport.jp/access/bus2.html",
  airline:"https://www.hkexpress.com/zh-hk/travel-help/check-in-guide",
  beppu:"https://www.klook.com/zh-HK/activity/163598-yufuin-kyushu-wildlife-park-african-safari-dazaifu-one-day-tour/",
  saga:"https://www.klook.com/zh-HK/activity/230588-yutoku-inari-shrine-takeo-onsen-day-tour-with-strawberry-picking/",
  canal:"https://canalcity.co.jp/information/detail/66",
  bayside:"https://www.baysideplace.jp/2026-2027年末年始営業時間のご案内",
  namiha:"https://namiha.jp/info/",
  jma:"https://www.jma.go.jp/bosai/forecast/#area_type=offices&area_code=",
  hakata:"https://www.jrhakatacity.com/newsevent/detail/index_cd-000904.html",
};
const days = [
 {date:"2026-12-27",area:"博多",title:"抵達福岡 · 博多購物",tip:"帶定防水鞋同保暖外套。落雨就留喺博多站連接嘅商場。",
  stops:[
  ["05:15","香港機場 T2","辦理登機、寄艙同食早餐。HK Express 櫃位喺 U 段，以當日通知為準。","香港國際機場第二客運大樓",links.airline,"登機資料","plane"],
  ["07:50","UO600 飛往福岡","11:55 抵達福岡國際線。日本比香港快 1 小時。","福岡空港 国際線ターミナル","","","plane"],
  ["12:00","入境 · 前往博多站","預 90 分鐘入境同拎行李。可搭直巴，或免費接駁車去國內線轉地鐵。","博多駅",links.airport,"機場交通","train"],
  ["13:30","寄行李 · 博多拉麵","先去 APA 寄行李，之後去 DEITOS 2 樓博多麵街道食豚骨拉麵。","博多めん街道","","","food"],
  ["15:00","APA Hotel 入住","博多站前 4 丁目，放低行李休息一陣。",hotels[0].address,hotels[0].site,"酒店官網","bed"],
  ["16:00","JR 博多城 · 行街","AMU Plaza、博多阪急、KITTE 博多，行到 18:30 左右。傍晚睇站前燈飾。","JR博多シティ",links.hakata,"商場時間","bag"],
  ["19:00","和牛燒肉或水炊雞鍋","建議預約兩位。","博多駅 水炊き 焼肉","","","food"]]},
 {date:"2026-12-28",area:"大名",title:"福岡 PARCO · 大名潮店巡禮",
  tip:"落大雨就留喺 PARCO 本館同新館，放晴先行西通同大名。由赤坂站搭地鐵直返博多。",
  stops:[
  ["09:30","博多 → 天神","搭地鐵空港線去天神站，跟福岡 PARCO 指示行。","天神駅 福岡パルコ","","","train"],
  ["10:00","BEAMS 福岡 · 新館 1–2 樓","先睇一樓男女裝，再上二樓試日系休閒服同配飾。","ビームス 福岡 福岡パルコ新館","https://www.beams.co.jp/shop/fkp/","品牌清單","bag"],
  ["11:00","極味や · 鐵板漢堡扒","本館 B1，趁開門先食午餐。排太耐就揀同層其他餐廳。","極味や 福岡パルコ店","https://fukuoka.parco.jp/shop/detail/?cd=006080","餐廳資料","food"],
  ["12:30","天神 Character Park · 本館 8 樓","一次過睇 KIDDY LAND、Snoopy Town 同鬆弛熊雜貨。","天神キャラパーク 福岡パルコ","https://fukuoka.parco.jp/shop/detail/?cd=006228","店舖資料","bag"],
  ["14:00","西通 · Stüssy Fukuoka","行去天神 2-5-13 睇街頭服飾，再過西通入大名。","Stussy Fukuoka 天神 2-5-13","https://www.stussy.com/blogs/chapters/stussy-fukuoka","門市資料","bag"],
  ["15:00","大名紺屋町通 · 古着同咖啡","沿小街向赤坂方向行，慢慢睇古着、波鞋同獨立小店，中途飲杯咖啡。","紺屋町通り 福岡 大名","","","bag"],
  ["17:30","赤坂站 → 博多","搭空港線返博多，先返酒店放低購物袋。",hotels[0].address,"","","train"],
  ["18:30","博多站晚餐","近酒店食牛腸鍋或炸豬扒，早啲休息，聽朝去佐賀。","博多駅 もつ鍋","","","food"]]},
 {date:"2026-12-29",area:"佐賀",title:"佐賀 · 士多啤梨與溫泉",tour:"saga",tip:"間中小雨可留喺溫室同圖書館。海中鳥居受潮汐影響，留意路面結冰。",
  alert:"拼團最少 4 人。團費參考 HK$678／2 位，採摘同浸溫泉另付。",
  stops:[
  ["08:50","博多站筑紫口集合","Oriental Hotel Fukuoka 附近 Lawson，09:00 出發。","ローソン オリエンタルホテル福岡博多ステーション店",links.saga,"Klook 訂團","train"],
  ["上午","溫室摘士多啤梨","約 1 小時，現場自費。","佐賀 吉野ヶ里 いちご狩り","","","food"],
  ["中午","三瀨雞套餐","吉野ヶ里みつせ鶏本鋪，固定午餐按方案確認。","吉野ヶ里 みつせ鶏本舗","","","food"],
  ["下午","祐德稻荷神社","參觀山坡上嘅朱紅色神社。","祐徳稲荷神社"],
  ["下午","大魚神社 · 海中鳥居","約 15 分鐘，水位隨潮汐變化。","大魚神社の海中鳥居"],
  ["下午","武雄圖書館及溫泉","可以揀圖書館休息或自費浸溫泉。停留時間由導遊安排。","武雄市図書館","","","bath"],
  ["19:30","返博多 · 自由晚餐","預計喺集合點落車。","博多駅 筑紫口","","","food"]]},
 {date:"2026-12-30",area:"運河城",title:"搬酒店 · 運河城新東館",tip:"落雨可以直接去東館行街，傍晚再決定睇唔睇噴泉。",
  stops:[
  ["10:00","APA 退房","帶齊行李，兩位可以搭的士去清川。",hotels[0].address,"","","bed"],
  ["10:30","Quintessa 寄行李","先交行李畀前台，15:00 後攞房。",hotels[1].address,hotels[1].site,"酒店官網","bed"],
  ["12:00","因幡烏冬 · 渡邊通店","試牛蒡天婦羅烏冬，出發前確認年尾營業。","因幡うどん 渡辺通店","https://inabaudon.com/","店舖資料","food"],
  ["13:00","REC COFFEE 藥院站前店","飲杯咖啡，行吓藥院小店。","REC COFFEE 薬院駅前店","https://rec-coffee.com/en/blogs/news/20261202","假期營業","food"],
  ["15:00","Quintessa 入住","Comic&Books，清川 2-6-23。",hotels[1].address,"","","bed"],
  ["16:00","博多運河城新東館","GLOBAL WORK、LAKOLE、3COINS+plus、GOOD MARKET KYUSHU 同 LOWYA。","キャナルシティ博多 イーストビル","https://canalcity.co.jp/shopsearch/floor/102","樓層指南","bag"],
  ["19:00","拉麵競技場","Center Walk 5 樓，試雞白湯或博多豬骨。","キャナルシティ博多 ラーメンスタジアム","https://canalcity.co.jp/ra_sta","餐廳名單","food"],
  ["20:00","冬季燈飾 · 音樂噴泉","表演時間同設備情況以當日公告為準。","キャナルシティ博多 サンプラザ","https://canalcity.co.jp/event/detail/40","表演時間"]]},
 {date:"2026-12-31",area:"天神",title:"天神購物 · 除夕倒數",tip:"大丸同天神地下街提早收舖，17:30 前買齊。落雨就沿地下街行。",
  stops:[
  ["09:30","酒店早餐 · 出發去天神","由渡邊通站搭七隈線去天神南。","天神南駅","","","train"],
  ["10:00","大丸福岡天神店 · 天神地下街","大丸食品樓層 09:30 開，百貨 10:00 開。地下街個別店舖有調整。","大丸福岡天神店","https://note.com/daimaru_fukuoka/n/nd0365cbd42ce","大丸公告","bag"],
  ["12:00","大丸東館 6 樓午餐","牛舌、涮涮鍋或日式定食。餐廳 11:00–18:00。","大丸福岡天神店 東館","","","food"],
  ["13:30","ONE FUKUOKA BLDG.","行生活設計店、書店同咖啡店。先核實除夕營業，休息就留喺地下街。","ONE FUKUOKA BLDG.","https://onefukuoka-building.jp/","商場官網","bag"],
  ["15:30","天神地下街","預 17:30 完成購物，大部分店舖 18:00 收。","天神地下街","https://www.tenchika.com/topics/detail.php?id=585","地下街公告","bag"],
  ["18:30","除夕晚餐 · 跨年蕎麥麵","運河城 Grand Building B1 澄十朗，最後點餐 22:00。燒肉 irori 最後點餐 21:00，建議預約。","日本そば 澄十朗",links.canal,"除夕營業","food"],
  ["20:00","ONE SESSIONS · 自選倒數","ONE FUKUOKA HOTEL 1 樓 THE CAFE，至翌日 01:00。翌日早起跟團，建議早走休息。","ONE FUKUOKA HOTEL THE CAFE","https://onefukuokahotel.jp/topics/10777/","活動詳情"]]},
 {date:"2027-01-01",area:"由布院",title:"由布院 · 金鱗湖與湯之坪街道",tour:"beppu",
  tip:"大分市預報只供參考，山上更凍。帶防風防水外套，出發前確認纜車運行及團方通知。",
  alert:"元旦團亦會去別府纜車同灶地獄。兩位名額、集合時間同門票待確認，次序跟導遊。",
  stops:[
  ["早上","博多站集合","由渡邊通酒店出發，預早 20 分鐘到。集合出口同時間以憑證為準。","博多駅",links.beppu,"Klook 訂團","train"],
  ["團內","別府纜車","上鶴見岳望別府灣。大風或結冰時留意停駛安排。","別府ロープウェイ","https://www.beppu-ropeway.co.jp/","運行資訊"],
  ["團內","灶地獄","睇地熱蒸氣同彩色溫泉池，帶小毛巾浸足湯。","かまど地獄","https://www.beppu-jigoku.com/fee/index.html","開放時間","bath"],
  ["團內","由布院 · 金鱗湖","先記低集合地點同時間，趁有日光行湖邊。天雨路滑，預留回程時間。","金鱗湖"],
  ["散步","湯之坪街道","由湖邊沿街慢行，見到有開嘅店先試小食。時間緊就直接返集合點。","湯の坪街道 由布院","","","food"],
  ["回程","返福岡 · 渡邊通","散團後食晚飯，返酒店執行李。",hotels[1].address,"","","bed"]],
  alternative:[
  ["09:30","酒店早餐","食足早餐，晏少少先食午餐。",hotels[1].address,"","","food"],
  ["10:30","出發去 Bayside Place 博多","搭的士或由天神搭西鐵巴士去博多埠頭，先睇假日班次。","ベイサイドプレイス博多","https://www.baysideplace.jp/access/","交通資料","train"],
  ["11:00","C 館大魚缸 · 港口散步","免費參觀，街頭鋼琴 10:00–17:00。博多港塔休館至 1/3。","ベイサイドプレイス博多",links.bayside,"元旦營業"],
  ["13:00","波葉之湯 · 天然溫泉","公眾浴場男女分開，毋須預約。1/1 特別收費，毛巾另計。兩位共用私人風呂需預約。","みなと温泉 波葉の湯",links.namiha,"溫泉收費","bath"],
  ["15:15","運河城 · 遲午餐","商店 10:00–21:00，餐廳一般 11:00–23:00。個別店舖時間有異。","キャナルシティ博多",links.canal,"元旦餐廳","food"],
  ["16:30","星乃珈琲店 · 新春購物","北館 B1，咖啡店最後點餐 20:30。","星乃珈琲店 キャナルシティ博多店","","","bag"],
  ["18:30","牛扒或炸豬扒","いきなり！ステーキ 最後點餐 21:00，さぼてん 20:00。","キャナルシティ博多 いきなりステーキ",links.canal,"營業時間","food"]]},
 {date:"2027-01-02",area:"回港",title:"最後購物 · 返回香港",tip:"預留時間拎行李。落雨就由博多站搭直巴或的士去國際線。",
  stops:[
  ["09:30","早餐 · 執行李","檢查護照、充電器同行李額。",hotels[1].address,"","","food"],
  ["11:00","Quintessa 退房","帶行李去博多站寄存。儲物櫃滿就寄放酒店，提早返去攞。","博多駅 コインロッカー","","","bed"],
  ["11:30","AMU Plaza · 買手信","明太子、博多通餅同零食。AMU 恢復正常營業，大丸天神休館。","アミュプラザ博多",links.hakata,"新年營業","bag"],
  ["13:00","博多站午餐","食完去攞行李，預留時間搭車。","博多駅 レストラン","","","food"],
  ["14:00","拎行李 · 出發去機場","直巴、的士或地鐵去國內線再轉免費接駁車。","福岡空港 国際線ターミナル",links.airport,"機場交通","train"],
  ["15:00","福岡機場國際線","辦理登機、寄艙同安檢。櫃位預計 17:00 截止。","福岡空港 国際線ターミナル",links.airline,"登機資料","plane"],
  ["18:00","UO639 飛返香港","21:00 抵達香港，時間以航空公司通知為準。","香港國際機場","","","plane"]]}
];
const backup = [
 ["10:00","JR 博多城","AMU Plaza 同博多阪急室內購物。","JR博多シティ",links.hakata,"營業時間","bag"],
 ["12:00","博多站午餐","DEITOS 2 樓拉麵或博多一番街。","博多デイトス","","","food"],
 ["14:00","天神室內購物","地鐵去天神站，行 ONE FUKUOKA BLDG. 同天神地下街。","ONE FUKUOKA BLDG.","https://onefukuoka-building.jp/","商場官網","bag"],
 ["17:00","波葉之湯","天然溫泉，先查交通及假日收費。","みなと温泉 波葉の湯",links.namiha,"營業時間","bath"]
];
const checklist = [
 ["一日團",["佐賀 12/29 確認成團、午餐、自費項目同集合點","由布院 1/1 確認兩位名額、纜車套餐、集合時間及門票","下載各團憑證及導遊聯絡資料"]],
 ["住宿及餐廳",["兩間酒店雙人房、早餐同寄存行李","保存機票及酒店電子憑證","確認除夕晚餐同元旦營業","波葉之湯特別收費，私人風呂先預約"]],
 ["出發前",["護照、旅遊保險及 Visit Japan Web","交通 IC 卡、eSIM 及日圓現金","防風外套、手套、防水鞋及摺傘","充電器、行動電源","出發前 24–48 小時再查天氣、航班、JR 同團方通知"]]
];
