/* ==========================================================================
   臺北市立南港高級工業職業學校 重機科 — 互動式網頁核心程式
   Modules:
   1. 認識重機科互動對照（重機科 vs 汽車科 vs 重型機車）
   2. 校內四大重型機具互動體驗實驗室（SVG 連動機構 + 構造標註 + 實習任務 + 自動示範）
   3. 三年課程與國家證照互動地圖（含能力成長指標與學生回饋）
   4. 升學進路、就業產學與實習工場探索
   5. 招生 Q&A 分類篩選與手風琴面板 + 行動版導覽列
   ========================================================================== */

(function () {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';

  /* ========================================================================
     DATA 1: 認識重機科對照資料
     ======================================================================== */
  const COMPARE_DATA = {
    heavy: {
      badgeClass: 'is-core',
      badgeText: '這就是南港高工重機科！',
      title: '專攻「重型工程機械」與「柴油動力 × 液氣壓控制」',
      desc:
        '重機科隸屬動力機械群，課程涵蓋大型車輛與工程機械的柴油引擎檢修、液氣壓迴路、電工電子、底盤拆裝與校內實機操作，培養能修、能控、也能操作大型機具的跨領域實戰人才。',
      specs: [
        { k: '核心動力', v: '柴油引擎、共軌噴射系統、重型機具傳動與底盤' },
        { k: '特色控制', v: '液壓與氣壓控制迴路、電氣氣壓自動控制與排錯' },
        { k: '校內實機', v: '迷你挖掘機（怪手）、堆高機、滑移式裝載機（小山貓）、高空作業車' },
        { k: '重點證照', v: '重機械修護－引擎丙級、氣壓丙級、重機械修護乙級、堆高機操作單一級' }
      ]
    },
    auto: {
      badgeClass: 'is-peer',
      badgeText: '同屬動力機械群 · 各有所長',
      title: '基礎相通，但重機科更聚焦「柴油大動力」與「液氣壓系統」',
      desc:
        '如同科主任張軒墉所分享，汽車科與重機科在引擎、底盤、電系基礎上相通，皆報考統測「動力機械群」；差異在於重機科深入大型商用車、工程機具柴油系統與利用流體傳遞巨大力量的液氣壓技術。',
      specs: [
        { k: '共同基礎', v: '引擎原理、汽車底盤（本科以吉普車實習）、基礎電學與量測' },
        { k: '重機科強項', v: '高扭力柴油引擎、液壓動臂／壓縮機構、氣壓電控與機具操作' },
        { k: '升學管道', v: '兩科同考統測「動力機械群」，皆可報考車輛、機械、機電等國立科大' },
        { k: '產業優勢', v: '除汽車領域外，更橫跨營建工程機械、軌道車輛、自動化氣動與工安產業' }
      ]
    },
    moto: {
      badgeClass: 'is-myth',
      badgeText: '最常見的誤會！',
      title: '此「重機」非彼「重機」：不是修大型重型機車',
      desc:
        '許多國中同學與家長第一時間會聯想到紅牌／黃牌重型機車，但走進南港高工實習工場，看到的是數噸重的挖掘機、鏟裝機、堆高機與高空作業車——「重機」其實是「重型機械（Heavy Machinery）」的簡稱！',
      specs: [
        { k: '真正全名', v: '重型機械科（Heavy Machinery Department）' },
        { k: '為什麼酷？', v: '在高中階段就能親手拆裝大型柴油引擎、接線控制氣壓缸，還能在校內開怪手與堆高機' },
        { k: '工安訓練', v: '因為機件重達數十公斤、動力龐大，科上極度重視「安全、技術、態度」專業養成' },
        { k: '適合對象', v: '喜歡動手拆裝、對大型機械運作或機電控制充滿好奇的同學（男女皆適合！）' }
      ]
    }
  };

  /* ========================================================================
     DATA 2: 四大校內實習機具規格、構造標註與控制定義
     ======================================================================== */
  const MACHINES = {
    excavator: {
      id: 'excavator',
      name: '迷你挖掘機（怪手）',
      code: 'HYD-EX35 · 履帶式',
      defaults: { travel: 0, boom: -34, stick: 78, bucket: 24 },
      controls: [
        { key: 'boom', label: '大臂舉升角度（Boom）', min: -56, max: -14, step: 1, unit: '°' },
        { key: 'stick', label: '二臂收放角度（Arm）', min: 42, max: 124, step: 1, unit: '°' },
        { key: 'bucket', label: '鏟斗開合角度（Bucket）', min: -22, max: 105, step: 1, unit: '°' },
        { key: 'travel', label: '履帶前後移動（Travel）', min: -65, max: 95, step: 1, unit: 'cm' }
      ],
      parts: [
        {
          id: 1,
          short: '柴油引擎室',
          name: '柴油動力引擎室與液壓主泵',
          desc: '位於車體後方兼具配重功能的柴油引擎室，驅動高壓柱塞式液壓泵，將引擎機械能轉換為高壓油流輸送至各執行油壓缸。',
          practice: '高一「柴油引擎實習」與高三「共軌噴射診斷」即深入拆裝與檢修同類型動力核心。',
          safety: '發動前須檢查機油油位、冷卻水與液壓油箱油面，嚴禁於引擎高溫運轉時打開水箱蓋。'
        },
        {
          id: 2,
          short: '動臂與油缸',
          name: '動臂與複動式液壓油壓缸',
          desc: '挖掘機最具代表性的力量核心！利用液體幾乎不可壓縮的帕斯卡原理，由方向控制閥切換油流方向，推動活塞桿承受數噸挖掘反力。',
          practice: '搭配高二「液氣壓控制實習」，從油壓迴路符號、閥件配置一路銜接到實機檢修。',
          safety: '油壓管路承載超過 180 bar 高壓，檢修前必須熄火並反覆撥動搖桿釋放殘餘壓力。'
        },
        {
          id: 3,
          short: '駕駛室搖桿',
          name: '防傾保護駕駛室與雙搖桿',
          desc: '採用 ISO 標準雙十字操縱桿，左手控制迴轉與二臂，右手控制大臂與鏟斗；安全鎖定桿（Safety Lock）放下後液壓先導油路才會接通。',
          practice: '高三校內戶外操作場實習，訓練雙手協調動作與平順挖溝、回填手感。',
          safety: '離開駕駛座前務必將鏟斗平放地面、拉起液壓安全鎖定桿並拔出鑰匙。'
        },
        {
          id: 4,
          short: '鏟斗與連桿',
          name: '鏟斗與四連桿挖掘機構',
          desc: '透過鏟斗油缸結合 H 型連桿將直線推力轉化為大角度挖掘扭力，斗齒採高耐磨合金鋼製成，負責切入土層並保持載土角度。',
          practice: '學習斗齒磨耗檢查、銷軸黃油潤滑保養與開挖角度控制。',
          safety: '作業半徑內嚴禁人員進入站立，禁止以鏟斗側面橫向敲擊硬物。'
        },
        {
          id: 5,
          short: '履帶與推土鏟',
          name: '履帶行走馬達與推土鏟',
          desc: '左右獨立液壓行走馬達驅動橡膠／鋼製履帶，大幅降低接地比壓以適應泥濘草地；前方推土鏟可整地並在挖掘時提供支撐穩定。',
          practice: '學習履帶張緊度調整、支重輪檢修與上坡行駛重心姿態。',
          safety: '斜坡移動時應降低大臂重心，將推土鏟朝向坡面下方以防傾覆。'
        }
      ]
    },

    forklift: {
      id: 'forklift',
      name: '平衡配重式堆高機',
      code: 'FLT-25D · 2.5 噸級',
      defaults: { drive: 10, lift: 18, tilt: 0 },
      controls: [
        { key: 'drive', label: '前後行駛位置（Drive）', min: -40, max: 360, step: 1, unit: 'cm' },
        { key: 'lift', label: '貨叉舉升高度（Lift）', min: 0, max: 175, step: 1, unit: 'm' },
        { key: 'tilt', label: '門架後仰 / 前傾（Tilt）', min: -6, max: 10, step: 0.5, unit: '°' }
      ],
      parts: [
        {
          id: 1,
          short: '液壓升降門架',
          name: '兩段式液壓升降門架與鏈條',
          desc: '由外門架、內門架、中央舉升油壓缸與高強度板式鏈條構成，利用定滑輪倍程機構讓貨叉能快速平穩升至三公尺高處。',
          practice: '對應勞動部「堆高機操作（單一級）」檢定與重機科場地實習核心項目。',
          safety: '舉升時切勿將手腳伸入門架滑槽之間；載貨行駛時門架應保持適度後仰且貨叉離地 15–20 公分。'
        },
        {
          id: 2,
          short: '貨叉與擋貨架',
          name: '鍛造鋼製貨叉與擋貨架',
          desc: 'L 型高強度鍛造合金貨叉用於插入棧板孔洞，後方擋貨架防止油桶或貨物向駕駛員方向滑落。',
          practice: '南港高工特色實習包含「堆高機搬運油桶棧板」與精準定點堆疊訓練。',
          safety: '嚴禁單叉挑貨、嚴禁以貨叉載人，行進中不可將貨叉舉在高空急煞或急轉。'
        },
        {
          id: 3,
          short: '護頂架 ROPS',
          name: '護頂架（ROPS）與迴轉警示燈',
          desc: '高剛性鋼架保護駕駛員免受上方貨物墜落傷害，搭配頂部閃爍警示燈與倒車蜂鳴器提醒周圍人員。',
          practice: '實習前須穿著反光背心、繫妥安全帶並逐項完成「作業前點檢表」。',
          safety: '行駛前確認警示燈、喇叭與煞車正常，轉彎視線受阻時應採倒車慢行。'
        },
        {
          id: 4,
          short: '後置配重塊',
          name: '後置鑄鐵配重塊（槓桿平衡原理）',
          desc: '堆高機如同蹺蹺板，以前輪為支點；厚重鑄鐵配重位於車尾，用來平衡前方貨物重量與載重中心距產生的前翻力矩。',
          practice: '結合力學計算理解「載重中心距（Load Center）」與額定荷重曲線，避免超載前傾。',
          safety: '不可站立於配重上方充當額外配重；貨物越重越要貼近貨叉根部並後仰門架。'
        },
        {
          id: 5,
          short: '後輪轉向軸',
          name: '後輪轉向軸與液壓動力方向機',
          desc: '與一般汽車相反，堆高機由後輪轉向、前輪驅動，藉此在狹窄倉儲走道達成極小迴轉半徑。',
          practice: '場地 S 型彎道與倒車入庫練習，掌握「車尾外甩（Tail Swing）」特性。',
          safety: '轉彎時車尾擺幅大，務必確認車尾兩側淨空並降低車速。'
        }
      ]
    },

    skidsteer: {
      id: 'skidsteer',
      name: '滑移式裝載機（小山貓）',
      code: 'SSL-180 · 靜液壓四驅',
      defaults: { drive: 0, arm: 6, dump: -4 },
      controls: [
        { key: 'drive', label: '前後滑移行駛（Skid Drive）', min: -60, max: 265, step: 1, unit: 'cm' },
        { key: 'arm', label: '舉升臂高度（Lift Arm）', min: 0, max: 60, step: 1, unit: '°' },
        { key: 'dump', label: '鏟斗後收 / 前傾（Bucket）', min: -24, max: 58, step: 1, unit: '°' }
      ],
      parts: [
        {
          id: 1,
          short: '防護駕駛籠',
          name: 'ROPS / FOPS 防滾防落物駕駛籠',
          desc: '密閉式鋼網防護籠搭配安全壓桿（Seat Bar），唯有壓下安全壓桿且駕駛員就座，液壓與行走系統才會解除鎖定。',
          practice: '在南港高工操作場練習進出駕駛室「三點接觸法」與標準啟動程序。',
          safety: '嚴禁將手臂或頭部伸出側邊鋼網外，避免舉升臂下降時造成夾傷危險。'
        },
        {
          id: 2,
          short: '舉升臂油缸',
          name: '左右對稱舉升臂與液壓舉升缸',
          desc: '雙側厚鋼板舉升臂包覆駕駛室兩側，由雙液壓缸同步推動，在高舉裝料時仍保有優異結構剛性。',
          practice: '學習液壓油缸同步性檢查、銷軸潤滑與舉升臂安全支撐桿（Lift Arm Support）使用。',
          safety: '於舉升臂升起狀態檢修引擎或下方部件前，必須鎖上機械式安全支撐桿！'
        },
        {
          id: 3,
          short: '快換式鏟斗',
          name: '快換式鏟斗與傾倒油缸',
          desc: '前端配備通用型快換機構（Quick-Tach），可迅速更換鏟斗、清掃刷、破碎錘或貨叉，一機多用。',
          practice: '實作砂石鏟運、推平整地與高位卸料角度控制技巧。',
          safety: '更換屬具後必須目視並測試鎖銷是否完全插入，載料行駛時保持低臂姿態。'
        },
        {
          id: 4,
          short: '靜液壓四驅',
          name: '四輪獨立靜液壓驅動（原地 360° 轉向）',
          desc: '沒有傳統方向盤與轉向連桿！透過左右兩組獨立液壓馬達差速驅動：左側正轉、右側反轉即可「原地零半徑迴轉」。',
          practice: '理解靜液壓閉迴路（Hydrostatic Transmission）泵浦與馬達配合原理。',
          safety: '原地急轉對輪胎磨耗大且易造成重心偏移，高舉載料時嚴禁高速轉向。'
        },
        {
          id: 5,
          short: '後置柴油引擎',
          name: '後置柴油引擎與高流量散熱模組',
          desc: '引擎縱置於車尾壓低重心，上掀式尾門讓檢修空氣濾清器、柴油濾芯與散熱排更直覺迅速。',
          practice: '結合柴油引擎燃料系與冷卻系檢修課程進行日常保修演練。',
          safety: '定期吹除散熱網粉塵防止液壓油過熱，並確認尾門安全扣牢靠。'
        }
      ]
    },

    aerial: {
      id: 'aerial',
      name: '電動剪刀式高空作業車',
      code: 'AWP-SC06 · 115年企業捐贈',
      defaults: { drive: 0, height: 0, deck: 0 },
      controls: [
        { key: 'drive', label: '底盤水平移動（Travel）', min: -110, max: 205, step: 1, unit: 'cm' },
        { key: 'height', label: '剪刀舉升高度（Lift Height）', min: 0, max: 6.0, step: 0.1, unit: 'm' },
        { key: 'deck', label: '延伸作業甲板（Deck Ext）', min: 0, max: 0.9, step: 0.05, unit: 'm' }
      ],
      parts: [
        {
          id: 1,
          short: '平台控制盒',
          name: '上部平台控制盒與急停開關',
          desc: '操作員在作業平台上方即可切換「行走」或「升降」模式，並配有雙重安全啟動板機、喇叭與紅色蘑菇頭緊急停止（E-Stop）按鈕。',
          practice: '115年1月獲鉅工實業與力大貿易捐贈實機入校，讓學生在校即接軌國際工安操作標準！',
          safety: '操作前先測試急停按鈕功能，高空微調移動時系統自動切換為「龜速安全模式」。'
        },
        {
          id: 2,
          short: '護欄與延伸台',
          name: '安全護欄、踢腳板與延伸甲板',
          desc: '四周 1.1 公尺高剛性安全護欄與底部防墜踢腳板保護工具與人員，前端延伸甲板可再向外水平延伸 0.9 公尺跨越下方障礙物。',
          practice: '訓練高空檢修動線規劃、全身背負式安全帶正確穿戴與安全母索勾掛。',
          safety: '嚴禁踩踏護欄或於平台上墊高梯具作業；人員必須全程將安全帶掛鉤扣於指定繫固點。'
        },
        {
          id: 3,
          short: '剪刀舉升臂',
          name: '三段剪刀式 X 連桿與中央液壓缸',
          desc: '由多組對稱高強度方管交叉鉸接而成，中央油壓缸伸長時透過三角幾何同步將平台垂直平穩頂升，具備高載重與大平台優勢。',
          practice: '結合機械力學、液壓防爆閥原理與電動重機械直流驅動系統認識。',
          safety: '油缸底部配備防爆管止回閥，即使油管破裂也能防止平台驟降；維修時必架設檢修安全撐桿。'
        },
        {
          id: 4,
          short: '防傾保護桿',
          name: '底盤防傾倒坑洞保護桿（Pothole Guard）',
          desc: '當平台開始舉升時，底盤兩側鋼製保護桿會自動向下展開貼近地面，大幅縮減離地間隙以防止單輪誤入坑洞導致整車傾覆。',
          practice: '觀察機械連動自動保護設計與傾斜感測器（Tilt Sensor）警報邏輯。',
          safety: '僅限於堅實平坦地面舉升（地面傾角須小於 2°），坑洞保護桿卡滯時系統將禁止舉升。'
        },
        {
          id: 5,
          short: '緊急下降閥',
          name: '地面緊急下降手動閥與電動電池組',
          desc: '車體採低噪音零排放深循環蓄電池驅動，底盤設有「地面控制切換鑰匙」與「紅色緊急下降拉環」，斷電時地面人員可安全緩降平台。',
          practice: '呼應智慧電動重機械趨勢，學習電池保養、充電安全與緊急救援演練。',
          safety: '每次作業前須確認地面人員熟悉緊急下降閥位置，並遠離高壓裸露電線。'
        }
      ]
    }
  };

  /* ========================================================================
     DATA 3: 三年課程與國家證照互動地圖
     ======================================================================== */
  const ROADMAP_DATA = {
    g1: {
      badge: 'GRADE 01 · 基礎扎根',
      title: '高一｜奠定柴油引擎與精密量測基礎',
      summary:
        '從零開始完全不用擔心！高一先建立工場安全紀律、正確工具使用與機械量測觀念，再由淺入深進入柴油引擎構造原理與完整拆裝實作，協助同學考取第一張國家專業證照。',
      courses: [
        {
          type: '實習核心',
          isPractice: true,
          name: '柴油引擎實習 I–II',
          brief: '柴油引擎本體分解、活塞環安裝檢查、汽缸磨耗量測與組裝運轉測試。',
          detail: '實習重點：認識四行程柴油機壓縮點火原理、練習使用扭力扳手依規範磅數鎖付缸蓋螺絲，避免鎖斷螺絲並建立精密工藝手感。'
        },
        {
          type: '實習核心',
          isPractice: true,
          name: '量測與鉗工基礎實習',
          brief: '游標卡尺、分厘卡、量缸錶精密量測，搭配虎鉗手工具加工訓練。',
          detail: '實習重點：以凸輪軸、活塞與汽缸套為對象進行 0.01mm 等級精密量測，讀懂零件公差與磨耗極限。'
        },
        {
          type: '專業理論',
          isPractice: false,
          name: '動力機械概論與柴油機原理',
          brief: '建立動力機械群基礎理論，銜接統測專業科目核心概念。',
          detail: '學習重點：涵蓋引擎熱力循環、燃燒室型式、潤滑冷卻與進排氣系統，讓動手拆裝知其然更知其所以然。'
        },
        {
          type: '工安素養',
          isPractice: false,
          name: '工場安全衛生與基本工具運用',
          brief: '大型機件搬運姿勢、防護具配戴與工具歸位管理。',
          detail: '學習重點：培養張主任強調的「安全、技術、態度」，從第一堂課就養成專業技師的工作習慣。'
        }
      ],
      certs: [
        {
          name: '重機械修護－引擎（丙級技術士）',
          level: '國家丙級證照',
          note: '高一核心考照目標：驗證柴油引擎拆裝、量測與基本調校實作能力'
        }
      ],
      skills: [
        { name: '柴油動力與引擎修護', val: 48 },
        { name: '液氣壓與電氣控制', val: 20 },
        { name: '精密量測與底盤實作', val: 52 },
        { name: '重型機具實務操作', val: 22 },
        { name: '工安規範與故障診斷', val: 45 }
      ],
      quote: {
        text: '「剛入學時連工具名稱都不熟，偶爾還會不小心鎖斷螺絲，但科上老師總是耐心帶我們查出原因、一步步修正，拆完第一顆柴油引擎超有成就感！」',
        author: '高一新生實習心聲 · 南港高工重機科'
      }
    },
    g2: {
      badge: 'GRADE 02 · 機電跨界',
      title: '高二｜電工電子、氣壓控制與吉普車底盤',
      summary:
        '現代重型機械早已全面電子化與自動化！高二跨入電工電子與氣壓迴路控制，訓練邏輯接線與量測排錯，同時以實體吉普車進行底盤各大系統拆裝，實力大躍進。',
      courses: [
        {
          type: '實習核心',
          isPractice: true,
          name: '氣壓與電氣氣壓控制實習',
          brief: '在專屬氣壓實習板上配置管路、電磁閥與電控接線，驗證邏輯動作。',
          detail: '實習重點：從純氣壓順序迴路進階到繼電器電氣氣壓控制，理解垃圾車壓縮機構、自動化產線與液壓先導控制的共通邏輯。'
        },
        {
          type: '實習核心',
          isPractice: true,
          name: '底盤實習（吉普車實車拆裝）',
          brief: '以校內吉普車為載具，實際拆裝輪胎、變速箱、煞車與避震懸吊系統。',
          detail: '實習重點：完整體驗傳動軸、差速器、轉向與油壓煞車檢修流程，強化大型載具底盤結構觀念。'
        },
        {
          type: '實習核心',
          isPractice: true,
          name: '電工電子實習',
          brief: '三用電錶量測、基礎感測器電路與車輛電系故障檢測排錯。',
          detail: '實習重點：看懂車輛電路圖、量測電壓／電流／導通狀態，為高三電腦控制與電動重機械打下基礎。'
        },
        {
          type: '專業理論',
          isPractice: false,
          name: '液氣壓學與重機械構造',
          brief: '深入流體壓力傳遞、油壓泵閥原理與重機械傳動系統理論。',
          detail: '學習重點：克服油壓計算與迴路識圖關卡，並結合同學分組討論與全國技能競賽／工科技藝競賽選手培訓。'
        }
      ],
      certs: [
        {
          name: '氣壓（丙級技術士）',
          level: '國家丙級證照',
          note: '高二核心考照目標：檢驗電氣氣壓迴路設計、配管接線與動作邏輯排除能力'
        }
      ],
      skills: [
        { name: '柴油動力與引擎修護', val: 72 },
        { name: '液氣壓與電氣控制', val: 76 },
        { name: '精密量測與底盤實作', val: 82 },
        { name: '重型機具實務操作', val: 52 },
        { name: '工安規範與故障診斷', val: 70 }
      ],
      quote: {
        text: '「把一整片複雜的氣壓管線與控制線路親手接好，按下開關看氣壓缸照著邏輯順利動作的那一刻，成就感就像打電動破關一樣！」',
        author: '重機科學生分享 · 改寫自 104 職場力專訪'
      }
    },
    g3: {
      badge: 'GRADE 03 · 實戰高峰',
      title: '高三｜共軌故障診斷、重型機具操作與升學就業衝刺',
      summary:
        '高三是三年技術大成階段！結合高壓共軌柴油噴射診斷、校內戶外重機具操作實習（怪手、小山貓、堆高機、高空作業車）與乙級／單一級檢定輔導，無縫銜接國立科大與頂尖產業。',
      courses: [
        {
          type: '實習核心',
          isPractice: true,
          name: '重型機具操作實習',
          brief: '校內操作場實際駕駛迷你挖掘機、滑移式裝載機、堆高機與高空作業車。',
          detail: '實習重點：涵蓋堆高機作業前點檢與油桶棧板搬運、戶外草地迷你挖掘機挖土、小山貓鏟裝及最新捐贈高空作業車安全操作。'
        },
        {
          type: '實習核心',
          isPractice: true,
          name: '共軌柴油引擎與故障診斷實習',
          brief: '現代高壓共軌噴射系統檢測、示波器／診斷儀判讀與綜合故障排除。',
          detail: '實習重點：學習聽音辨位與數據流分析，面對高難度綜合故障題型，直攻重機械修護乙級證照。'
        },
        {
          type: '跨域前瞻',
          isPractice: true,
          name: '專題實作與電動重機械探索',
          brief: '結合理論與創意完成專題製作，並接觸智慧電動重機械最新產業技術。',
          detail: '實習重點：結合南港高工智慧電動車技術教學中心資源，拓展低碳電動載具、感測控制與工安科技視野。'
        },
        {
          type: '升學就業',
          isPractice: false,
          name: '統測動力機械群衝刺與業界參訪',
          brief: '系統整理統測專業一、專業二考科，並安排廠商參訪與校園徵才。',
          detail: '學習重點：協助學生準備學習歷程檔案、技優甄審（乙級證照／競賽加分）與產學攜手專班銜接。'
        }
      ],
      certs: [
        {
          name: '重機械修護（乙級技術士）',
          level: '國家乙級證照',
          note: '高三進階挑戰！具備技優甄審升學加分與業界高階技師認可價值'
        },
        {
          name: '堆高機操作（單一級技術士）',
          level: '單一級證照輔導',
          note: '年滿 18 歲學生即可搭配校內實習場地輔導報考，畢業即具備實用職能'
        },
        {
          name: '重機械操作實務訓練（挖掘機／鏟裝機／推土機方向）',
          level: '進階實作接軌',
          note: '累積實際機具操控時數與國際高空工安實務素養'
        }
      ],
      skills: [
        { name: '柴油動力與引擎修護', val: 94 },
        { name: '液氣壓與電氣控制', val: 90 },
        { name: '精密量測與底盤實作', val: 92 },
        { name: '重型機具實務操作', val: 95 },
        { name: '工安規範與故障診斷', val: 96 }
      ],
      quote: {
        text: '「女生讀重機科一樣能靠細心觀察與聽音判斷找出引擎故障！高三能同時考證照、操作大型機具，還能透過產學合作一邊讀科大一邊累積業界經驗。」',
        author: '重機科女同學分享 · 改寫自 104 職場力專訪'
      }
    }
  };

  /* ========================================================================
     DATA 4: 升學、就業與實習環境資料
     ======================================================================== */
  const PATHWAY_DATA = {
    study: [
      {
        code: 'GROUP 01 · 動力機械群',
        title: '車輛工程系 / 能源與冷凍空調',
        desc: '直接延續引擎、底盤與電控優勢，進入國立臺北科技大學、臺灣師範大學、屏東科技大學、虎尾科技大學等名校深造智慧載具與新能源動力。',
        tags: ['車輛工程', '電動載具', '統測動力機械群']
      },
      {
        code: 'GROUP 02 · 跨界機械',
        title: '機械工程系 / 機電整合與自動化',
        desc: '憑藉高二紮實的電氣氣壓控制與精密量測實力，無縫接軌智慧製造、工業機器人、自動化產線與機電系統整合領域。',
        tags: ['機械工程', '自動化工程', '機電整合']
      },
      {
        code: 'GROUP 03 · 航太與海事',
        title: '飛機修護 / 輪機工程 / 職業安全衛生',
        desc: '大型柴油動力、液壓飛行控制面與嚴格工安檢核文化，讓重機科畢業生在航空維修、商船輪機工程與環安衛工程科系大放異彩。',
        tags: ['飛機修護', '輪機工程', '環境安全衛生']
      }
    ],
    career: [
      {
        code: 'CAREER 01 · 工程與運輸主力',
        title: '重型工程機具與商用卡車技術工程師',
        desc: '負責挖掘機、裝載機、堆高機、拖車頭與大型客貨車的系統診斷、液壓檢修與專業操作，屬於長期缺工的高薪藍海技術職缺。',
        tags: ['重型機具修護', '大型商用車廠', '校園徵才']
      },
      {
        code: 'CAREER 02 · 軌道與智慧自動化',
        title: '軌道車輛維修與自動化氣動系統維護',
        desc: '南港高工與產業界保持緊密產學合作（如軌道車輛與大型設備廠商實習機會），也可投入半導體與科技廠房的自動化氣壓／液壓設備運維。',
        tags: ['軌道車輛工程', '廠務氣動系統', '產學攜手']
      },
      {
        code: 'CAREER 03 · 國際工安與電動重機',
        title: '高空作業設備與電動重機械新興產業',
        desc: '結合 115 年企業捐贈高空作業車實機教學與智慧電動車技術教學中心資源，搶先掌握綠色低碳工程機械與國際高空工安實務。',
        tags: ['高空作業車工安', '電動重機械', '企業捐贈合作']
      }
    ],
    workshop: [
      {
        code: 'FACILITY 01 · 動力與修護工場',
        title: '引擎實習工場 × 重機械修護工場 × 鉗工量測室',
        desc: '明亮寬敞的標準化檢定場域，配備多具柴油引擎實習台、高壓共軌教具、吉普車底盤實習載具、精密量測工具與虎鉗加工檯。',
        tags: ['柴油引擎實習台', '燃料系統檢修', '檢定標準場地']
      },
      {
        code: 'FACILITY 02 · 控制與戶外實機',
        title: '氣壓電控實習室 × 校園工程機械操作場',
        desc: '室內配置成排氣壓與電氣控制實習工作檯；戶外設有專屬重機械操作場與草地實作區，讓學生在校內實際駕駛四類主力重型機具。',
        tags: ['氣壓電控工作板', '戶外實機練習場', '油桶搬運實習']
      },
      {
        code: 'HONOR 03 · 競賽與師資實力',
        title: '全國技能競賽／工科技藝競賽 × 產學碩士師資',
        desc: '由具備車輛研發中心（ARTC）與業界實務資歷的教師群帶領，南港高工重機科選手屢屢在分區及全國技能競賽、工科技藝競賽締造佳績！',
        tags: ['全國技能競賽', '工科技藝競賽', '實務經驗師資']
      }
    ]
  };

  /* ========================================================================
     DATA 5: 招生常見 Q&A
     ======================================================================== */
  const FAQ_DATA = [
    {
      cat: 'basics',
      catLabel: '認識科系',
      q: '重機科是學修「重型機車」嗎？跟汽車科有什麼差別？',
      a: '不是重型機車喔！這裡的「重機」是指「重型機械（Heavy Machinery）」，包含挖掘機（怪手）、鏟裝機（小山貓）、堆高機、高空作業車與重型柴油車輛。相較於汽車科，重機科在共通的引擎、底盤、電系基礎之外，更深入「大馬力柴油引擎」、「液氣壓傳動控制」以及「重型機具操作與檢修」，而且兩科同樣報考統測動力機械群，升學管道一樣寬廣！'
    },
    {
      cat: 'learning',
      catLabel: '學習與實作',
      q: '女生適合就讀重機科嗎？零件會不會太重搬不動？',
      a: '非常適合！現代重機修護強調的是「原理理解、儀器量測、聽音診斷與機電控制邏輯」，大型重件皆搭配吊架、千斤頂與油壓輔助機具操作，絕非單靠蠻力。本科就有許多表現亮眼的女同學，憑藉細心的觀察力與紮實練習，在引擎檢修、氣壓配盤與證照檢定都表現非常優秀。'
    },
    {
      cat: 'learning',
      catLabel: '學習與實作',
      q: '國中完全沒有碰過工具或機械基礎，高一進來會不會跟不上？',
      a: '完全不會！高一課程就是從零開始規劃：從認識每支扳手、卡尺與工場安全守則起步，由老師分組手把手示範拆裝。剛開始鎖錯螺絲或看不懂圖都很正常，科上老師會耐心帶你一步步釐清原因，只要對動手實作有好奇心，都能穩紮穩打學會專業技能。'
    },
    {
      cat: 'future',
      catLabel: '證照與未來出路',
      q: '在校三年可以輔導考取哪些證照？操作怪手或高空作業車安全嗎？',
      a: '三年依序規劃：高一輔導「重機械修護－引擎丙級」、高二輔導「氣壓丙級」、高三挑戰「重機械修護乙級」，年滿 18 歲還能在校內輔導報考「堆高機操作單一級」並累積重型機具實作經驗。安全是本科第一原則——所有實機操作皆在教師全程督導、穿戴反光背心／安全帽／安全帶並完成作業前點檢後才進行。'
    },
    {
      cat: 'future',
      catLabel: '證照與未來出路',
      q: '讀重機科以後一定要去工地嗎？升學可以考哪些科技大學？',
      a: '絕對不是只能去工地！畢業生升學透過統測「動力機械群」，可申請北科大、臺師大、屏科大、虎尾科大、勤益科大等校之車輛工程、機械工程、機電整合、飛機修護、輪機工程、自動化或職安衛相關科系。就業方面也橫跨軌道車輛（如捷運維修）、自動化科技廠房氣動維護、大型商用車原廠技師與重機具研發操作，選擇非常多元。'
    },
    {
      cat: 'basics',
      catLabel: '認識科系',
      q: '國中生想先體驗重機科實作，或家長想進一步詢問招生資訊怎麼聯絡？',
      a: '歡迎參加臺北市國中技藝教育課程、南港高工校園開放日與宣導體驗活動，親自走進工場摸摸柴油引擎與氣壓實習板！如需諮詢課程或預約參訪，歡迎直接致電南港高工重機科辦公室 (02) 2782-5432 轉 2101，或寄信至 nk.2101@gm.nkhs.tp.edu.tw。'
    }
  ];

  /* ========================================================================
     HELPER UTILITIES
     ======================================================================== */
  function el(tag, attrs = {}, children = []) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      node.setAttribute(k, String(v));
    }
    for (const child of children) {
      if (typeof child === 'string') {
        node.appendChild(document.createTextNode(child));
      } else if (child) {
        node.appendChild(child);
      }
    }
    return node;
  }

  function rad(deg) {
    return (deg * Math.PI) / 180;
  }

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  /* ========================================================================
     MODULE 1: 認識重機科對照面板
     ======================================================================== */
  function initCompareSection() {
    const tabs = document.querySelectorAll('.compare-tab');
    const panel = document.getElementById('compare-panel');
    if (!panel || !tabs.length) return;

    function renderCompare(key) {
      const data = COMPARE_DATA[key];
      if (!data) return;

      tabs.forEach((t) => {
        t.setAttribute('aria-selected', t.dataset.compare === key ? 'true' : 'false');
      });

      panel.innerHTML = `
        <div>
          <span class="compare-verdict ${data.badgeClass}">${data.badgeText}</span>
          <h3>${data.title}</h3>
          <p>${data.desc}</p>
        </div>
        <ul class="compare-specs">
          ${data.specs
            .map(
              (s) => `
            <li>
              <span class="spec-key">${s.k}</span>
              <span class="spec-val">${s.v}</span>
            </li>
          `
            )
            .join('')}
        </ul>
      `;
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => renderCompare(tab.dataset.compare));
    });

    renderCompare('heavy');
  }

  /* ========================================================================
     MODULE 2: 四大重型機具互動模擬實驗室
     ======================================================================== */
  const labState = {
    activeMachine: 'excavator',
    showHotspots: true,
    selectedPart: 1,
    demoRunning: false,
    demoTimer: null,
    completedMissions: {
      excavator: false,
      forklift: false,
      skidsteer: false,
      aerial: false
    },

    // Current animated numeric states
    values: {
      excavator: { ...MACHINES.excavator.defaults },
      forklift: { ...MACHINES.forklift.defaults },
      skidsteer: { ...MACHINES.skidsteer.defaults },
      aerial: { ...MACHINES.aerial.defaults }
    },

    // Machine-specific interactive mission states
    missions: {
      excavator: {
        hasSoil: false,
        dumpedCount: 0,
        fallingTick: 0
      },
      forklift: {
        preCheckDone: false,
        carryingPallet: false,
        palletOnRack: false,
        palletX: 438
      },
      skidsteer: {
        hasGravel: false,
        dumpedCount: 0,
        fallingTick: 0,
        spinDir: 0
      },
      aerial: {
        harnessChecked: false,
        levelChecked: false,
        interlockWarn: false,
        inspected: false
      }
    }
  };

  function drawHydraulicCylinder(parent, x1, y1, x2, y2, barrelFrac = 0.56, thickness = 11) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const dist = Math.hypot(dx, dy) || 1;
    const ux = dx / dist;
    const uy = dy / dist;
    const bx = x1 + ux * dist * barrelFrac;
    const by = y1 + uy * dist * barrelFrac;

    // Chrome inner rod (full span)
    parent.appendChild(
      el('line', {
        x1,
        y1,
        x2,
        y2,
        stroke: '#cbd5e1',
        'stroke-width': Math.max(4, thickness * 0.48),
        'stroke-linecap': 'round'
      })
    );
    // Steel outer barrel
    parent.appendChild(
      el('line', {
        x1,
        y1,
        x2: bx,
        y2: by,
        stroke: '#252c35',
        'stroke-width': thickness,
        'stroke-linecap': 'round'
      })
    );
    // Highlight edge on barrel
    parent.appendChild(
      el('line', {
        x1,
        y1,
        x2: bx,
        y2: by,
        stroke: '#526072',
        'stroke-width': 2,
        'stroke-linecap': 'round'
      })
    );
    // End pins
    parent.appendChild(el('circle', { cx: x1, cy: y1, r: 4.5, fill: '#94a3b8', stroke: '#13161a', 'stroke-width': 1.5 }));
    parent.appendChild(el('circle', { cx: x2, cy: y2, r: 4.5, fill: '#94a3b8', stroke: '#13161a', 'stroke-width': 1.5 }));
  }

  function renderBackdrop(machineId) {
    const g = document.getElementById('svg-backdrop');
    g.innerHTML = '';

    // Concrete workshop / practice yard floor slab
    g.appendChild(el('rect', { x: 0, y: 365, width: 820, height: 75, fill: '#1f252d' }));
    g.appendChild(el('line', { x1: 0, y1: 365, x2: 820, y2: 365, stroke: '#526072', 'stroke-width': 2 }));
    // Subtle safety yellow ground stripe
    g.appendChild(el('rect', { x: 0, y: 367, width: 820, height: 4, fill: '#e5a00d', opacity: 0.4 }));

    // Left engineering elevation scale (0m to 6m)
    g.appendChild(el('line', { x1: 36, y1: 65, x2: 36, y2: 365, stroke: '#3c4654', 'stroke-width': 1.5 }));
    const maxMeters = machineId === 'aerial' ? 6 : 3;
    const stepCount = machineId === 'aerial' ? 6 : 3;
    for (let i = 0; i <= stepCount; i++) {
      const y = 365 - (i / stepCount) * 280;
      g.appendChild(el('line', { x1: 28, y1: y, x2: 40, y2: y, stroke: '#64748b', 'stroke-width': 1.5 }));
      const label = el(
        'text',
        {
          x: 24,
          y: y + 4,
          fill: '#8a96a6',
          'font-family': 'JetBrains Mono, monospace',
          'font-size': 11,
          'text-anchor': 'end'
        },
        [`${i}m`]
      );
      g.appendChild(label);
    }

    // Distance markers along floor
    for (let x = 100; x <= 760; x += 110) {
      g.appendChild(el('line', { x1: x, y1: 365, x2: x, y2: 376, stroke: '#475569', 'stroke-width': 1.2 }));
    }

    // Subtle horizon building silhouette for spatial depth
    g.appendChild(el('line', { x1: 54, y1: 318, x2: 790, y2: 318, stroke: '#2c3440', 'stroke-width': 1, 'stroke-dasharray': '4 6' }));
  }

  /* ------------------------------------------------------------------------
     RENDER MACHINE 1: 迷你挖掘機（怪手）
     ------------------------------------------------------------------------ */
  function renderExcavator() {
    const sceneG = document.getElementById('svg-scene');
    const machG = document.getElementById('svg-machine');
    const fxG = document.getElementById('svg-fx');
    sceneG.innerHTML = '';
    machG.innerHTML = '';
    fxG.innerHTML = '';

    const v = labState.values.excavator;
    const m = labState.missions.excavator;
    const cx = 270 + v.travel;
    const groundY = 365;

    // 1. Scene: Soil Mound & Steel Dump Hopper
    const moundHeight = Math.max(18, 42 - m.dumpedCount * 8);
    sceneG.appendChild(
      el('path', {
        d: `M 465 ${groundY} Q 528 ${groundY - moundHeight * 1.9} 592 ${groundY} Z`,
        fill: 'url(#grad-soil)',
        stroke: '#c08b55',
        'stroke-width': 1.2
      })
    );
    sceneG.appendChild(
      el('text', { x: 528, y: 388, fill: '#d6b286', 'font-size': 12, 'text-anchor': 'middle', 'font-weight': 700 }, [
        '土方開挖區'
      ])
    );

    // Dump Hopper on right (x: 622..768, top rim y=282)
    sceneG.appendChild(
      el('polygon', {
        points: `622,282 768,282 752,${groundY} 638,${groundY}`,
        fill: '#232a33',
        stroke: '#64748b',
        'stroke-width': 2
      })
    );
    // Hazard edge on hopper rim
    sceneG.appendChild(el('rect', { x: 622, y: 282, width: 146, height: 8, fill: 'url(#hazard-stripe)' }));
    if (m.dumpedCount > 0) {
      const fillH = Math.min(62, m.dumpedCount * 30);
      sceneG.appendChild(
        el('path', {
          d: `M 642 ${groundY - 2} L 635 ${groundY - fillH} Q 695 ${groundY - fillH - 18} 755 ${groundY - fillH} L 748 ${groundY - 2} Z`,
          fill: 'url(#grad-soil)'
        })
      );
    }
    sceneG.appendChild(
      el('text', { x: 695, y: 388, fill: m.dumpedCount > 0 ? '#34c785' : '#f2b729', 'font-size': 12, 'text-anchor': 'middle', 'font-weight': 700 }, [
        m.dumpedCount > 0 ? `卸料斗（已完成 ${m.dumpedCount} 斗）` : '目標卸料斗'
      ])
    );

    // 2. Undercarriage & Crawler Track + Front Dozer Blade
    // Dozer blade
    machG.appendChild(el('line', { x1: cx + 70, y1: 348, x2: cx + 102, y2: 356, stroke: '#3d4754', 'stroke-width': 7 }));
    machG.appendChild(
      el('path', {
        d: `M ${cx + 98} 338 Q ${cx + 108} 352 ${cx + 114} 364 L ${cx + 102} 364 Q ${cx + 96} 352 ${cx + 92} 342 Z`,
        fill: 'url(#grad-yellow)',
        stroke: '#171b21',
        'stroke-width': 1.5
      })
    );

    // Track belt outer housing
    machG.appendChild(
      el('rect', {
        x: cx - 80,
        y: 332,
        width: 158,
        height: 32,
        rx: 16,
        fill: '#181c22',
        stroke: '#475569',
        'stroke-width': 3
      })
    );
    // Track rollers & drive sprockets (rotate with travel)
    const wheelRot = v.travel * 3.2;
    [cx - 63, cx + 61].forEach((wx) => {
      const wg = el('g', { transform: `translate(${wx}, 348) rotate(${wheelRot})` });
      wg.appendChild(el('circle', { r: 11, fill: '#334155', stroke: '#94a3b8', 'stroke-width': 2 }));
      wg.appendChild(el('line', { x1: -8, y1: 0, x2: 8, y2: 0, stroke: '#cbd5e1', 'stroke-width': 2 }));
      wg.appendChild(el('line', { x1: 0, y1: -8, x2: 0, y2: 8, stroke: '#cbd5e1', 'stroke-width': 2 }));
      machG.appendChild(wg);
    });
    for (let rx = cx - 35; rx <= cx + 35; rx += 23) {
      machG.appendChild(el('circle', { cx: rx, cy: 354, r: 5.5, fill: '#475569', stroke: '#94a3b8', 'stroke-width': 1.2 }));
    }

    // Slew ring turret base
    machG.appendChild(el('rect', { x: cx - 34, y: 322, width: 68, height: 11, rx: 2, fill: '#334155', stroke: '#0f172a' }));

    // 3. Upper House: Counterweight Diesel Engine + Cab
    // Engine rear body
    machG.appendChild(
      el('path', {
        d: `M ${cx - 76} 274 Q ${cx - 82} 262 ${cx - 64} 260 L ${cx + 52} 260 L ${cx + 56} 322 L ${cx - 70} 322 Q ${cx - 82} 312 ${cx - 76} 274 Z`,
        fill: 'url(#grad-yellow)',
        stroke: '#171b21',
        'stroke-width': 2
      })
    );
    // Engine louver vents
    for (let i = 0; i < 4; i++) {
      machG.appendChild(el('line', { x1: cx - 64, y1: 274 + i * 8, x2: cx - 34, y2: 274 + i * 8, stroke: '#171b21', 'stroke-width': 2.5, 'stroke-linecap': 'round' }));
    }
    // Exhaust pipe
    machG.appendChild(el('path', { d: `M ${cx - 56} 260 L ${cx - 56} 240 L ${cx - 64} 236`, fill: 'none', stroke: '#475569', 'stroke-width': 5, 'stroke-linecap': 'round' }));

    // Cab ROPS frame
    machG.appendChild(
      el('path', {
        d: `M ${cx - 22} 262 L ${cx - 12} 214 L ${cx + 38} 214 L ${cx + 48} 262 Z`,
        fill: 'url(#grad-dark-iron)',
        stroke: '#111418',
        'stroke-width': 2
      })
    );
    // Cab glass window
    machG.appendChild(
      el('polygon', {
        points: `${cx - 14},258 ${cx - 7},221 ${cx + 33},221 ${cx + 41},258`,
        fill: 'url(#grad-glass)',
        stroke: '#64748b',
        'stroke-width': 1.2
      })
    );
    // Operator seat & joystick silhouette inside cab
    machG.appendChild(el('rect', { x: cx - 5, y: 242, width: 12, height: 15, rx: 2, fill: '#1e293b' }));
    machG.appendChild(el('line', { x1: cx + 18, y1: 256, x2: cx + 22, y2: 240, stroke: '#f2b729', 'stroke-width': 2.5 }));
    // Beacon light on cab roof
    machG.appendChild(el('rect', { x: cx + 8, y: 206, width: 10, height: 8, rx: 3, fill: '#f59e0b' }));
    // NKHS badge on chassis
    machG.appendChild(el('rect', { x: cx - 22, y: 288, width: 62, height: 18, rx: 2, fill: '#171b21' }));
    machG.appendChild(el('text', { x: cx + 9, y: 301, fill: '#f2b729', 'font-family': 'JetBrains Mono, monospace', 'font-size': 10, 'font-weight': 800, 'text-anchor': 'middle' }, ['NKHS-35']));

    // 4. Kinematics: Boom -> Stick -> Bucket
    const bx0 = cx + 44;
    const by0 = 294;
    const L1 = 152;
    const a1 = rad(v.boom);
    // Curved excavator boom elbow point
    const elbowAngle = a1 - rad(17);
    const elbowX = bx0 + 82 * Math.cos(elbowAngle);
    const elbowY = by0 + 82 * Math.sin(elbowAngle);
    const bx1 = bx0 + L1 * Math.cos(a1);
    const by1 = by0 + L1 * Math.sin(a1);

    const L2 = 118;
    const a2 = a1 + rad(v.stick);
    const bx2 = bx1 + L2 * Math.cos(a2);
    const by2 = by1 + L2 * Math.sin(a2);

    // Stick upper rear extension for stick hydraulic cylinder
    const stickRearX = bx1 - 24 * Math.cos(a2) + 12 * Math.sin(a2);
    const stickRearY = by1 - 24 * Math.sin(a2) - 12 * Math.cos(a2);

    const a3 = a2 + rad(v.bucket);
    const L3 = 48;
    const tipX = bx2 + L3 * Math.cos(a3 + rad(18));
    const tipY = by2 + L3 * Math.sin(a3 + rad(18));

    // Boom Hydraulic Cylinder (chassis -> boom elbow bottom)
    drawHydraulicCylinder(machG, cx + 56, 314, elbowX + 6, elbowY + 14, 0.56, 11);

    // Curved Boom Steel Beam
    machG.appendChild(
      el('path', {
        d: `M ${bx0} ${by0} L ${elbowX} ${elbowY} L ${bx1} ${by1}`,
        fill: 'none',
        stroke: '#171b21',
        'stroke-width': 24,
        'stroke-linejoin': 'round',
        'stroke-linecap': 'round'
      })
    );
    machG.appendChild(
      el('path', {
        d: `M ${bx0} ${by0} L ${elbowX} ${elbowY} L ${bx1} ${by1}`,
        fill: 'none',
        stroke: 'url(#grad-yellow)',
        'stroke-width': 19,
        'stroke-linejoin': 'round',
        'stroke-linecap': 'round'
      })
    );

    // Stick Hydraulic Cylinder (boom top -> stick rear lug)
    drawHydraulicCylinder(machG, elbowX - 6, elbowY - 14, stickRearX, stickRearY, 0.55, 9);

    // Flexible Hydraulic Hose along boom-stick joint
    machG.appendChild(
      el('path', {
        d: `M ${elbowX} ${elbowY - 12} Q ${bx1 + 14} ${by1 - 26} ${bx1 + 26 * Math.cos(a2)} ${by1 + 26 * Math.sin(a2)}`,
        fill: 'none',
        stroke: '#0f172a',
        'stroke-width': 3.5
      })
    );

    // Stick / Arm Beam
    machG.appendChild(
      el('path', {
        d: `M ${stickRearX} ${stickRearY} L ${bx1} ${by1} L ${bx2} ${by2}`,
        fill: 'none',
        stroke: '#171b21',
        'stroke-width': 18,
        'stroke-linejoin': 'round',
        'stroke-linecap': 'round'
      })
    );
    machG.appendChild(
      el('path', {
        d: `M ${stickRearX} ${stickRearY} L ${bx1} ${by1} L ${bx2} ${by2}`,
        fill: 'none',
        stroke: 'url(#grad-yellow)',
        'stroke-width': 14,
        'stroke-linejoin': 'round',
        'stroke-linecap': 'round'
      })
    );

    // Bucket Hydraulic Cylinder (stick upper lug -> bucket linkage)
    const stickMidX = bx1 + 26 * Math.cos(a2) + 12 * Math.sin(a2);
    const stickMidY = by1 + 26 * Math.sin(a2) - 12 * Math.cos(a2);
    const bktLinkX = bx2 + 16 * Math.cos(a3 - rad(58));
    const bktLinkY = by2 + 16 * Math.sin(a3 - rad(58));
    drawHydraulicCylinder(machG, stickMidX, stickMidY, bktLinkX, bktLinkY, 0.54, 7.5);

    // Bucket Shape (rotated around bx2, by2)
    const bktGroup = el('g', { transform: `translate(${bx2}, ${by2}) rotate(${(a3 * 180) / Math.PI})` });
    // Scoop cavity
    bktGroup.appendChild(
      el('path', {
        d: 'M -6 -10 L 42 4 L 46 16 Q 28 32 4 28 Q -12 22 -8 4 Z',
        fill: 'url(#grad-steel)',
        stroke: '#0f172a',
        'stroke-width': 2
      })
    );
    // Bucket teeth
    bktGroup.appendChild(el('polygon', { points: '42,4 54,10 46,16', fill: '#e5a00d', stroke: '#0f172a', 'stroke-width': 1.2 }));
    // Soil inside bucket if loaded!
    if (m.hasSoil) {
      bktGroup.appendChild(
        el('path', {
          d: 'M -2 2 Q 20 -10 38 6 L 34 20 Q 15 24 0 18 Z',
          fill: 'url(#grad-soil)',
          stroke: '#c08b55',
          'stroke-width': 1
        })
      );
    }
    machG.appendChild(bktGroup);

    // Pivot Pins
    [
      [bx0, by0],
      [bx1, by1],
      [bx2, by2]
    ].forEach(([px, py]) => {
      machG.appendChild(el('circle', { cx: px, cy: py, r: 5.5, fill: '#e2e8f0', stroke: '#171b21', 'stroke-width': 2 }));
    });

    // 5. Mission Logic: Scoop Soil -> Dump in Hopper
    if (!m.hasSoil && tipX >= 455 && tipX <= 605 && tipY >= 312 && v.bucket >= 48) {
      m.hasSoil = true;
    }
    if (m.hasSoil && tipX >= 618 && tipX <= 768 && tipY <= 295 && v.bucket <= 18) {
      m.hasSoil = false;
      m.dumpedCount += 1;
      m.fallingTick = 22;
      markMissionComplete('excavator');
    }

    // Falling soil animation feedback
    if (m.fallingTick > 0) {
      m.fallingTick -= 1;
      for (let i = 0; i < 6; i++) {
        const px = tipX - 10 + ((i * 11) % 24);
        const py = tipY + 12 + (22 - m.fallingTick) * 3.8 + (i % 3) * 8;
        if (py < groundY - 4) {
          fxG.appendChild(el('circle', { cx: px, cy: py, r: 4.5, fill: '#b5804c' }));
        }
      }
      requestAnimationFrame(() => {
        if (labState.activeMachine === 'excavator' && labState.missions.excavator.fallingTick > 0) {
          renderActiveMachine();
        }
      });
    }

    // 6. Telemetry + Mission Status + Moving Hotspots
    const reachM = Math.max(0.8, (tipX - cx) / 95).toFixed(2);
    const heightM = Math.max(0, (groundY - tipY) / 93).toFixed(2);
    const hydraulicBar = Math.round(148 + (m.hasSoil ? 42 : 0) + Math.abs(v.boom + 34) * 0.6);

    updateTelemetry([
      { label: '主液壓系統油壓', val: `${hydraulicBar} bar`, tone: hydraulicBar > 185 ? 'is-warn' : 'is-safe' },
      { label: '鏟斗作業半徑', val: `${reachM} m`, tone: '' },
      { label: '斗齒離地高度', val: `${heightM} m`, tone: '' },
      { label: '鏟斗負載狀態', val: m.hasSoil ? '滿載土方' : '空斗待命', tone: m.hasSoil ? 'is-warn' : '' }
    ]);

    const done = labState.completedMissions.excavator;
    let missionDesc = '步驟 1：降低大臂並將鏟斗移至「土方開挖區」，將鏟斗角度捲收超過 50° 舀取土方。';
    if (m.hasSoil) {
      missionDesc = '步驟 2（已舀滿土方！）：抬高大臂並向右移動至「目標卸料斗」上方，將鏟斗角度展開小於 18° 倒料！';
    } else if (done) {
      missionDesc = `挑戰完成！已成功將 ${m.dumpedCount} 斗土方精準投入卸料斗，可繼續操作或切換其他機具。`;
    }
    updateMissionBar('土方開挖與裝載實習', missionDesc, done);

    renderHotspots([
      { id: 1, x: cx - 50, y: 288 },
      { id: 2, x: elbowX, y: elbowY },
      { id: 3, x: cx + 10, y: 238 },
      { id: 4, x: bx2, y: by2 - 14 },
      { id: 5, x: cx, y: 348 }
    ]);
  }

  /* ------------------------------------------------------------------------
     RENDER MACHINE 2: 平衡配重式堆高機
     ------------------------------------------------------------------------ */
  function renderForklift() {
    const sceneG = document.getElementById('svg-scene');
    const machG = document.getElementById('svg-machine');
    const fxG = document.getElementById('svg-fx');
    sceneG.innerHTML = '';
    machG.innerHTML = '';
    fxG.innerHTML = '';

    const v = labState.values.forklift;
    const m = labState.missions.forklift;
    const groundY = 365;
    const fx = 170 + v.drive;
    const liftPx = v.lift; // 0..175
    const liftM = (liftPx / 175) * 3.0;

    // 1. Scene: Industrial Storage Rack (right side, shelf at y=228)
    const rackX = 600;
    const rackW = 148;
    const shelfY = 228;
    // Rack uprights
    sceneG.appendChild(el('rect', { x: rackX, y: 155, width: 10, height: groundY - 155, fill: '#334155' }));
    sceneG.appendChild(el('rect', { x: rackX + rackW - 10, y: 155, width: 10, height: groundY - 155, fill: '#334155' }));
    // Diagonal bracing
    sceneG.appendChild(el('line', { x1: rackX + 8, y1: shelfY + 12, x2: rackX + rackW - 8, y2: groundY - 6, stroke: '#475569', 'stroke-width': 2.5 }));
    sceneG.appendChild(el('line', { x1: rackX + rackW - 8, y1: shelfY + 12, x2: rackX + 8, y2: groundY - 6, stroke: '#475569', 'stroke-width': 2.5 }));
    // Shelf steel beam
    sceneG.appendChild(el('rect', { x: rackX - 4, y: shelfY, width: rackW + 8, height: 12, rx: 2, fill: '#d97706', stroke: '#171b21' }));
    sceneG.appendChild(
      el('text', { x: rackX + rackW / 2, y: 388, fill: m.palletOnRack ? '#34c785' : '#f2b729', 'font-size': 12, 'text-anchor': 'middle', 'font-weight': 700 }, [
        m.palletOnRack ? '油桶棧板已安全上架！' : '高層儲物貨架 (2.2m)'
      ])
    );

    // Helper to draw wooden pallet + 3 blue oil drums
    function drawOilPallet(parent, px, py, angleDeg = 0) {
      const pg = el('g', { transform: `translate(${px}, ${py}) rotate(${angleDeg})` });
      // Wooden pallet
      pg.appendChild(el('rect', { x: 0, y: -14, width: 84, height: 5, fill: '#b4824b', stroke: '#5c3c1b' }));
      pg.appendChild(el('rect', { x: 4, y: -9, width: 12, height: 9, fill: '#8c6134' }));
      pg.appendChild(el('rect', { x: 36, y: -9, width: 12, height: 9, fill: '#8c6134' }));
      pg.appendChild(el('rect', { x: 68, y: -9, width: 12, height: 9, fill: '#8c6134' }));
      // 3 blue industrial oil drums (matching NKHS real training!)
      [6, 31, 56].forEach((dx) => {
        pg.appendChild(el('rect', { x: dx, y: -62, width: 22, height: 48, rx: 2, fill: 'url(#grad-blue)', stroke: '#0f2942', 'stroke-width': 1.4 }));
        pg.appendChild(el('line', { x1: dx, y1: -46, x2: dx + 22, y2: -46, stroke: '#93c5fd', 'stroke-width': 1.5, opacity: 0.7 }));
        pg.appendChild(el('line', { x1: dx, y1: -30, x2: dx + 22, y2: -30, stroke: '#93c5fd', 'stroke-width': 1.5, opacity: 0.7 }));
      });
      parent.appendChild(pg);
    }

    // 2. Mast Kinematics
    const mx0 = fx + 74;
    const my0 = 338;
    const tiltRad = rad(v.tilt);
    // Calculate fork heel & tip world coords
    const forkBaseLocalX = 14;
    const forkBaseLocalY = 20 - liftPx;
    const cosT = Math.cos(tiltRad);
    const sinT = Math.sin(tiltRad);
    const forkHeelX = mx0 + forkBaseLocalX * cosT - forkBaseLocalY * sinT;
    const forkHeelY = my0 + forkBaseLocalX * sinT + forkBaseLocalY * cosT;
    const forkTipX = forkHeelX + 78 * cosT;
    const forkTipY = forkHeelY + 78 * sinT;
    const forkMidX = (forkHeelX + forkTipX) / 2;

    // Mission logic for pallet pickup & rack placement
    if (!m.carryingPallet && !m.palletOnRack) {
      // Pick up from ground if forks inserted into pallet slot and lifted
      if (forkTipX >= m.palletX + 32 && forkHeelX <= m.palletX + 42 && liftPx >= 14 && liftPx <= 55 && Math.abs(v.tilt) <= 5) {
        m.carryingPallet = true;
      }
    } else if (m.carryingPallet) {
      // Place onto rack shelf when positioned over rack and lowered near shelf level
      const overRack = forkTipX >= rackX + 35 && forkHeelX <= rackX + rackW - 20;
      const nearShelf = forkHeelY >= shelfY - 18 && forkHeelY <= shelfY + 18;
      if (overRack && nearShelf && v.tilt >= -4.5 && v.tilt <= 4.5) {
        m.carryingPallet = false;
        m.palletOnRack = true;
        if (m.preCheckDone) {
          markMissionComplete('forklift');
        }
      }
      // Or set back on ground if lowered completely before rack
      if (!overRack && liftPx <= 4) {
        m.carryingPallet = false;
        m.palletX = clamp(forkHeelX - 2, 340, 510);
      }
    }

    // Draw pallet on ground or rack if not currently carried
    if (!m.carryingPallet && !m.palletOnRack) {
      drawOilPallet(sceneG, m.palletX, groundY);
      sceneG.appendChild(
        el('text', { x: m.palletX + 42, y: 388, fill: '#93c5fd', 'font-size': 12, 'text-anchor': 'middle', 'font-weight': 700 }, [
          '油桶棧板 (600kg)'
        ])
      );
    } else if (m.palletOnRack) {
      drawOilPallet(sceneG, rackX + 26, shelfY);
    }

    // 3. Draw Mast & Forks Group (tilts around mx0, my0)
    const mastG = el('g', { transform: `translate(${mx0}, ${my0}) rotate(${v.tilt})` });
    // Outer mast rail
    mastG.appendChild(el('rect', { x: -7, y: -158, width: 14, height: 174, rx: 2, fill: '#1f2630', stroke: '#64748b', 'stroke-width': 1.5 }));
    // Inner telescopic mast rail (rises proportionally)
    const innerRise = Math.max(0, liftPx - 45);
    mastG.appendChild(el('rect', { x: -4, y: -152 - innerRise, width: 8, height: 162, fill: '#475569' }));
    // Central hydraulic lift ram inside mast
    mastG.appendChild(el('rect', { x: -2.5, y: -130 - innerRise * 0.7, width: 5, height: 138 + innerRise * 0.7, fill: 'url(#grad-chrome)' }));
    // Fork carriage & backrest
    const carY = 20 - liftPx;
    mastG.appendChild(el('rect', { x: 5, y: carY - 48, width: 9, height: 52, rx: 1, fill: '#27303b', stroke: '#94a3b8' }));
    // Backrest horizontal bars
    mastG.appendChild(el('line', { x1: 6, y1: carY - 36, x2: 14, y2: carY - 36, stroke: '#e5a00d', 'stroke-width': 2 }));
    mastG.appendChild(el('line', { x1: 6, y1: carY - 22, x2: 14, y2: carY - 22, stroke: '#e5a00d', 'stroke-width': 2 }));
    // L-Shaped forged steel forks
    mastG.appendChild(
      el('path', {
        d: `M 12 ${carY - 28} L 18 ${carY - 28} L 18 ${carY - 2} L 92 ${carY} L 92 ${carY + 5} L 12 ${carY + 5} Z`,
        fill: '#94a3b8',
        stroke: '#171b21',
        'stroke-width': 1.4
      })
    );
    // Carried pallet attached smoothly to forks
    if (m.carryingPallet) {
      drawOilPallet(mastG, 15, carY - 2, 0);
    }
    machG.appendChild(mastG);

    // Tilt hydraulic cylinder connecting chassis to mast
    const mastCylX = mx0 + -4 * cosT - -32 * sinT;
    const mastCylY = my0 + -4 * sinT + -32 * cosT;
    drawHydraulicCylinder(machG, fx + 34, 312, mastCylX, mastCylY, 0.58, 8);

    // 4. Forklift Chassis, Counterweight, ROPS Cage & Wheels
    // Main yellow body + rounded rear counterweight
    machG.appendChild(
      el('path', {
        d: `M ${fx - 76} 296 Q ${fx - 84} 282 ${fx - 64} 278 L ${fx + 52} 286 L ${fx + 70} 308 L ${fx + 70} 342 L ${fx - 66} 342 Q ${fx - 80} 336 ${fx - 76} 296 Z`,
        fill: 'url(#grad-yellow)',
        stroke: '#171b21',
        'stroke-width': 2
      })
    );
    // Heavy cast iron counterweight lower dark block
    machG.appendChild(
      el('path', {
        d: `M ${fx - 76} 308 L ${fx - 36} 308 L ${fx - 36} 342 L ${fx - 66} 342 Q ${fx - 80} 336 ${fx - 76} 308 Z`,
        fill: 'url(#grad-dark-iron)',
        stroke: '#0f172a',
        'stroke-width': 1.5
      })
    );
    // ROPS Overhead Guard Frame
    machG.appendChild(
      el('path', {
        d: `M ${fx - 46} 282 L ${fx - 36} 214 L ${fx + 32} 214 L ${fx + 54} 290`,
        fill: 'none',
        stroke: '#171b21',
        'stroke-width': 8,
        'stroke-linejoin': 'round'
      })
    );
    machG.appendChild(
      el('path', {
        d: `M ${fx - 46} 282 L ${fx - 36} 214 L ${fx + 32} 214 L ${fx + 54} 290`,
        fill: 'none',
        stroke: '#334155',
        'stroke-width': 4.5,
        'stroke-linejoin': 'round'
      })
    );
    // Seat & steering wheel inside guard
    machG.appendChild(el('rect', { x: fx - 24, y: 266, width: 22, height: 16, rx: 3, fill: '#1e293b' }));
    machG.appendChild(el('line', { x1: fx + 24, y1: 286, x2: fx + 12, y2: 256, stroke: '#94a3b8', 'stroke-width': 3.5 }));
    machG.appendChild(el('line', { x1: fx + 4, y1: 254, x2: fx + 20, y2: 258, stroke: '#e2e8f0', 'stroke-width': 3.5, 'stroke-linecap': 'round' }));
    // Safety beacon (glows amber when pre-check done!)
    machG.appendChild(el('rect', { x: fx - 32, y: 204, width: 12, height: 10, rx: 3, fill: m.preCheckDone ? '#f59e0b' : '#475569' }));
    // Side model plate
    machG.appendChild(el('rect', { x: fx - 24, y: 304, width: 58, height: 17, rx: 2, fill: '#171b21' }));
    machG.appendChild(el('text', { x: fx + 5, y: 316, fill: '#f2b729', 'font-family': 'JetBrains Mono, monospace', 'font-size': 10, 'font-weight': 800, 'text-anchor': 'middle' }, ['NKHS-25']));

    // Front Drive Wheel (larger) & Rear Steering Wheel (smaller)
    const wheelAngle = v.drive * 2.8;
    [
      { x: fx + 46, y: 342, r: 23 },
      { x: fx - 44, y: 346, r: 19 }
    ].forEach((w) => {
      const wg = el('g', { transform: `translate(${w.x}, ${w.y}) rotate(${wheelAngle})` });
      wg.appendChild(el('circle', { r: w.r, fill: '#161a20', stroke: '#475569', 'stroke-width': 3 }));
      wg.appendChild(el('circle', { r: w.r * 0.55, fill: '#e5a00d', stroke: '#171b21', 'stroke-width': 2 }));
      wg.appendChild(el('line', { x1: -w.r * 0.4, y1: 0, x2: w.r * 0.4, y2: 0, stroke: '#171b21', 'stroke-width': 2.5 }));
      wg.appendChild(el('line', { x1: 0, y1: -w.r * 0.4, x2: 0, y2: w.r * 0.4, stroke: '#171b21', 'stroke-width': 2.5 }));
      machG.appendChild(wg);
    });

    // 5. Real-Time Load Stability Calculation
    let stability = 100;
    if (m.carryingPallet) {
      stability -= liftM * 10;
      if (v.tilt > 0) stability -= v.tilt * 4.5 + liftM * v.tilt * 1.4;
      else stability += Math.abs(v.tilt) * 1.5;
    } else if (v.tilt > 4) {
      stability -= v.tilt * 1.5;
    }
    stability = Math.round(clamp(stability, 18, 100));
    const stabTone = stability >= 75 ? 'is-safe' : stability >= 50 ? 'is-warn' : 'is-danger';

    updateTelemetry([
      { label: '貨叉離地高度', val: `${liftM.toFixed(2)} m`, tone: '' },
      { label: '門架傾角', val: `${v.tilt > 0 ? '前傾 +' : v.tilt < 0 ? '後仰 ' : '水平 '}${v.tilt}°`, tone: v.tilt > 3 && m.carryingPallet ? 'is-warn' : '' },
      { label: '載重重心穩定度', val: `${stability}%`, tone: stabTone },
      { label: '作業前點檢', val: m.preCheckDone ? '已完成 ✓' : '待確認', tone: m.preCheckDone ? 'is-safe' : 'is-warn' }
    ]);

    const done = labState.completedMissions.forklift;
    let missionDesc = '步驟 1：先勾選右側「完成作業前點檢」，再向前行駛將低位貨叉插入油桶棧板下方舉起。';
    if (m.preCheckDone && !m.carryingPallet && !m.palletOnRack) {
      missionDesc = '步驟 2：向前開至油桶棧板處（低高度插入），再調高貨叉（≥ 0.35m）即可穩穩叉起油桶棧板！';
    } else if (m.carryingPallet && stability < 55) {
      missionDesc = '警戒！高舉且門架前傾會使重心前移，請先將門架「後仰」穩定載重再移向貨架！';
    } else if (m.carryingPallet) {
      missionDesc = '步驟 3（已叉起油桶棧板！）：適度後仰門架，升至 2.2m 並開向右側貨架，調回水平即可放上貨架！';
    } else if (m.palletOnRack && !m.preCheckDone) {
      missionDesc = '已將油桶棧板放上貨架！別忘了補勾選右側「作業前點檢」完成完整工安流程。';
    } else if (done) {
      missionDesc = '挑戰完成！您已完成點檢並將 600kg 油桶棧板安全搬運上架！';
    }
    updateMissionBar('油桶棧板安全搬運實習', missionDesc, done);

    renderHotspots([
      { id: 1, x: mx0, y: Math.max(130, my0 - 110 - innerRise * 0.4) },
      { id: 2, x: forkMidX, y: forkHeelY - 12 },
      { id: 3, x: fx - 12, y: 218 },
      { id: 4, x: fx - 56, y: 318 },
      { id: 5, x: fx - 44, y: 348 }
    ]);
  }

  /* ------------------------------------------------------------------------
     RENDER MACHINE 3: 滑移式裝載機（小山貓）
     ------------------------------------------------------------------------ */
  function renderSkidSteer() {
    const sceneG = document.getElementById('svg-scene');
    const machG = document.getElementById('svg-machine');
    const fxG = document.getElementById('svg-fx');
    sceneG.innerHTML = '';
    machG.innerHTML = '';
    fxG.innerHTML = '';

    const v = labState.values.skidsteer;
    const m = labState.missions.skidsteer;
    const groundY = 365;
    const sx = 220 + v.drive;

    // 1. Scene: Gravel Pile + High-Wall Dump Chute
    const pileH = Math.max(18, 38 - m.dumpedCount * 7);
    sceneG.appendChild(
      el('path', {
        d: `M 420 ${groundY} Q 485 ${groundY - pileH * 2} 548 ${groundY} Z`,
        fill: '#64748b',
        stroke: '#94a3b8',
        'stroke-width': 1.2
      })
    );
    sceneG.appendChild(
      el('text', { x: 484, y: 388, fill: '#cbd5e1', 'font-size': 12, 'text-anchor': 'middle', 'font-weight': 700 }, [
        '級配砂石堆'
      ])
    );

    // High-Wall Dump Chute (x: 610..758, rim y=248)
    sceneG.appendChild(
      el('polygon', {
        points: `610,248 758,248 746,${groundY} 622,${groundY}`,
        fill: '#232a33',
        stroke: '#64748b',
        'stroke-width': 2
      })
    );
    sceneG.appendChild(el('rect', { x: 610, y: 248, width: 148, height: 8, fill: 'url(#hazard-stripe)' }));
    if (m.dumpedCount > 0) {
      const fh = Math.min(82, m.dumpedCount * 36);
      sceneG.appendChild(
        el('path', {
          d: `M 626 ${groundY - 2} L 620 ${groundY - fh} Q 684 ${groundY - fh - 16} 748 ${groundY - fh} L 742 ${groundY - 2} Z`,
          fill: '#64748b',
          stroke: '#94a3b8'
        })
      );
    }
    sceneG.appendChild(
      el('text', { x: 684, y: 388, fill: m.dumpedCount > 0 ? '#34c785' : '#f2b729', 'font-size': 12, 'text-anchor': 'middle', 'font-weight': 700 }, [
        m.dumpedCount > 0 ? `砂石清運槽（已完成 ${m.dumpedCount} 次）` : '高位砂石清運槽'
      ])
    );

    // 2. Skid-Steer Compact Body & ROPS Cab
    // Main rear engine hull
    machG.appendChild(
      el('path', {
        d: `M ${sx - 68} 274 L ${sx - 56} 248 L ${sx + 46} 266 L ${sx + 58} 336 L ${sx - 64} 336 Z`,
        fill: 'url(#grad-yellow)',
        stroke: '#171b21',
        'stroke-width': 2
      })
    );
    // Rear cooling grille
    for (let i = 0; i < 4; i++) {
      machG.appendChild(el('line', { x1: sx - 59, y1: 278 + i * 9, x2: sx - 36, y2: 278 + i * 9, stroke: '#171b21', 'stroke-width': 2.8, 'stroke-linecap': 'round' }));
    }
    // ROPS protective cab cage
    machG.appendChild(
      el('path', {
        d: `M ${sx - 24} 256 L ${sx - 12} 214 L ${sx + 34} 214 L ${sx + 48} 268 Z`,
        fill: 'url(#grad-dark-iron)',
        stroke: '#111418',
        'stroke-width': 2
      })
    );
    // Protective mesh window
    machG.appendChild(
      el('polygon', {
        points: `${sx - 16},254 ${sx - 7},221 ${sx + 29},221 ${sx + 39},260`,
        fill: 'url(#grad-glass)',
        stroke: '#64748b',
        'stroke-width': 1.2
      })
    );
    for (let gx = sx - 8; gx <= sx + 28; gx += 9) {
      machG.appendChild(el('line', { x1: gx, y1: 222, x2: gx + 4, y2: 256, stroke: '#334155', 'stroke-width': 1 }));
    }

    // 4 Rugged Skid Tires (side view shows front + rear wheel; spin indicator shows skid differential)
    const wheelAngle = v.drive * 3 + m.spinDir * 45;
    [sx - 36, sx + 34].forEach((wx) => {
      const wg = el('g', { transform: `translate(${wx}, 340) rotate(${wheelAngle})` });
      wg.appendChild(el('circle', { r: 24, fill: '#15191f', stroke: '#475569', 'stroke-width': 3.5 }));
      wg.appendChild(el('circle', { r: 12, fill: '#e5a00d', stroke: '#171b21', 'stroke-width': 2 }));
      for (let a = 0; a < 360; a += 60) {
        const rx = Math.cos(rad(a)) * 10;
        const ry = Math.sin(rad(a)) * 10;
        wg.appendChild(el('circle', { cx: rx, cy: ry, r: 1.8, fill: '#171b21' }));
      }
      machG.appendChild(wg);
    });

    // 3. Radial Lift Arm Kinematics
    const ax0 = sx - 40;
    const ay0 = 256;
    const armLen = 148;
    const svgArmAngle = rad(38 - v.arm); // 0° arm -> +38° down (ground), 60° arm -> -22° high!
    const ax1 = ax0 + armLen * Math.cos(svgArmAngle);
    const ay1 = ay0 + armLen * Math.sin(svgArmAngle);

    // Mid-arm attachment point for lift hydraulic cylinder
    const armMidX = ax0 + 78 * Math.cos(svgArmAngle);
    const armMidY = ay0 + 78 * Math.sin(svgArmAngle);
    drawHydraulicCylinder(machG, sx - 16, 316, armMidX, armMidY + 6, 0.56, 10);

    // Heavy Lift Arm Steel Beam
    machG.appendChild(
      el('line', {
        x1: ax0,
        y1: ay0,
        x2: ax1,
        y2: ay1,
        stroke: '#171b21',
        'stroke-width': 20,
        'stroke-linecap': 'round'
      })
    );
    machG.appendChild(
      el('line', {
        x1: ax0,
        y1: ay0,
        x2: ax1,
        y2: ay1,
        stroke: 'url(#grad-yellow)',
        'stroke-width': 15,
        'stroke-linecap': 'round'
      })
    );

    // Quick-Tach Bucket rotated by v.dump
    const dumpRad = rad(v.dump);
    const bktTipX = ax1 + 58 * Math.cos(dumpRad);
    const bktTipY = ay1 + 14 + 58 * Math.sin(dumpRad);

    // Bucket tilt cylinder (upper arm -> bucket top lug)
    const tiltBaseX = ax0 + 102 * Math.cos(svgArmAngle - rad(7));
    const tiltBaseY = ay0 + 102 * Math.sin(svgArmAngle - rad(7));
    const tiltLugX = ax1 - 14 * Math.sin(dumpRad);
    const tiltLugY = ay1 - 16 * Math.cos(dumpRad);
    drawHydraulicCylinder(machG, tiltBaseX, tiltBaseY, tiltLugX, tiltLugY, 0.55, 7);

    const bktG = el('g', { transform: `translate(${ax1}, ${ay1}) rotate(${v.dump})` });
    bktG.appendChild(
      el('path', {
        d: 'M -8 -22 L 8 -22 L 58 10 L 54 18 L -8 18 Z',
        fill: 'url(#grad-steel)',
        stroke: '#0f172a',
        'stroke-width': 2
      })
    );
    // Bucket cutting edge
    bktG.appendChild(el('line', { x1: 36, y1: 18, x2: 58, y2: 14, stroke: '#e5a00d', 'stroke-width': 3.5 }));
    if (m.hasGravel) {
      bktG.appendChild(
        el('path', {
          d: 'M -2 -8 Q 22 -20 44 6 L 42 15 L -2 15 Z',
          fill: '#94a3b8',
          stroke: '#cbd5e1',
          'stroke-width': 1
        })
      );
    }
    machG.appendChild(bktG);

    // Pivot pins
    machG.appendChild(el('circle', { cx: ax0, cy: ay0, r: 5.5, fill: '#e2e8f0', stroke: '#171b21', 'stroke-width': 2 }));
    machG.appendChild(el('circle', { cx: ax1, cy: ay1, r: 5.5, fill: '#e2e8f0', stroke: '#171b21', 'stroke-width': 2 }));

    // 4. Mission Logic: Scoop Gravel -> High Dump into Chute
    if (!m.hasGravel && bktTipX >= 425 && bktTipX <= 565 && v.arm <= 14 && v.dump <= -4) {
      m.hasGravel = true;
    }
    if (m.hasGravel && bktTipX >= 605 && bktTipX <= 758 && ay1 <= 245 && v.dump >= 28) {
      m.hasGravel = false;
      m.dumpedCount += 1;
      m.fallingTick = 20;
      markMissionComplete('skidsteer');
    }

    if (m.fallingTick > 0) {
      m.fallingTick -= 1;
      for (let i = 0; i < 6; i++) {
        const px = bktTipX - 6 + ((i * 9) % 20);
        const py = bktTipY + 8 + (20 - m.fallingTick) * 4.2 + (i % 3) * 7;
        if (py < groundY - 4) {
          fxG.appendChild(el('circle', { cx: px, cy: py, r: 4, fill: '#94a3b8' }));
        }
      }
      requestAnimationFrame(() => {
        if (labState.activeMachine === 'skidsteer' && labState.missions.skidsteer.fallingTick > 0) {
          renderActiveMachine();
        }
      });
    }

    const bucketH = Math.max(0, (groundY - (ay1 + 16)) / 92).toFixed(2);
    const psiBar = Math.round(160 + (m.hasGravel ? 35 : 0) + v.arm * 0.5);

    updateTelemetry([
      { label: '靜液壓系統油壓', val: `${psiBar} bar`, tone: 'is-safe' },
      { label: '鏟斗舉升高度', val: `${bucketH} m`, tone: '' },
      { label: '轉向系統模式', val: '四輪差速滑移', tone: '' },
      { label: '鏟斗載料狀態', val: m.hasGravel ? '已鏟滿砂石' : '空斗待命', tone: m.hasGravel ? 'is-warn' : '' }
    ]);

    const done = labState.completedMissions.skidsteer;
    let missionDesc = '步驟 1：保持低舉升臂，行駛至「級配砂石堆」並將鏟斗後收（≤ -5°）鏟起砂石。';
    if (m.hasGravel) {
      missionDesc = '步驟 2（已鏟滿砂石！）：將舉升臂升至 45° 以上，開至右側「高位清運槽」再將鏟斗前傾（≥ 30°）傾倒！';
    } else if (done) {
      missionDesc = `挑戰完成！已完成 ${m.dumpedCount} 次砂石鏟裝清運，展現小山貓靈活高效的作業特性。`;
    }
    updateMissionBar('砂石鏟運與高位傾倒實習', missionDesc, done);

    renderHotspots([
      { id: 1, x: sx + 2, y: 226 },
      { id: 2, x: armMidX + 16, y: armMidY + 8 },
      { id: 3, x: ax1 + 26, y: ay1 - 4 },
      { id: 4, x: sx + 34, y: 340 },
      { id: 5, x: sx - 52, y: 292 }
    ]);
  }

  /* ------------------------------------------------------------------------
     RENDER MACHINE 4: 電動剪刀式高空作業車（115年最新捐贈設備）
     ------------------------------------------------------------------------ */
  function renderAerial() {
    const sceneG = document.getElementById('svg-scene');
    const machG = document.getElementById('svg-machine');
    const fxG = document.getElementById('svg-fx');
    sceneG.innerHTML = '';
    machG.innerHTML = '';
    fxG.innerHTML = '';

    const v = labState.values.aerial;
    const m = labState.missions.aerial;
    const groundY = 365;
    const ax = 285 + v.drive;
    const risePx = (v.height / 6.0) * 184;
    const totalH = 36 + risePx;
    const platY = 318 - totalH;
    const extPx = (v.deck / 0.9) * 66;

    // 1. Scene: Overhead Workshop Steel Truss & Target Sensor/Lighting Inspection Box
    sceneG.appendChild(el('rect', { x: 470, y: 40, width: 320, height: 14, fill: '#334155', stroke: '#475569' }));
    for (let tx = 482; tx < 780; tx += 36) {
      sceneG.appendChild(el('line', { x1: tx, y1: 40, x2: tx + 18, y2: 54, stroke: '#64748b', 'stroke-width': 1.5 }));
      sceneG.appendChild(el('line', { x1: tx + 18, y1: 54, x2: tx + 36, y2: 40, stroke: '#64748b', 'stroke-width': 1.5 }));
    }
    // Inspection box hanging from truss (x: 632..698, y: 66..110 — clear of platform & hotspot 01!)
    sceneG.appendChild(el('line', { x1: 665, y1: 54, x2: 665, y2: 66, stroke: '#94a3b8', 'stroke-width': 3 }));
    sceneG.appendChild(
      el('rect', {
        x: 632,
        y: 66,
        width: 66,
        height: 44,
        rx: 4,
        fill: '#1e293b',
        stroke: m.inspected ? '#34c785' : '#f2b729',
        'stroke-width': 2
      })
    );
    sceneG.appendChild(
      el('circle', {
        cx: 665,
        cy: 84,
        r: 7,
        fill: m.inspected ? '#34c785' : '#ef5b52'
      })
    );
    sceneG.appendChild(
      el('text', { x: 665, y: 103, fill: '#e2e8f0', 'font-size': 9.5, 'text-anchor': 'middle', 'font-weight': 700 }, [
        m.inspected ? '檢修正常 ✓' : '高空檢修點'
      ])
    );
    sceneG.appendChild(
      el('text', { x: 645, y: 31, fill: m.inspected ? '#34c785' : '#f2b729', 'font-size': 11.5, 'text-anchor': 'middle', 'font-weight': 700 }, [
        '目標：5.0m–5.6m 工場照明與感測配電箱'
      ])
    );

    // 2. Scissor Base Chassis, Wheels & Auto Pothole Protection Bars
    const baseW = 148;
    const baseLeft = ax - baseW / 2;
    // Pothole protection bar deploys downward when height > 0.4m!
    const potholeDrop = v.height > 0.4 ? 12 : 0;
    machG.appendChild(
      el('rect', {
        x: baseLeft + 26,
        y: 342 + potholeDrop,
        width: baseW - 52,
        height: 8,
        rx: 2,
        fill: v.height > 0.4 ? '#f2b729' : '#475569',
        stroke: '#171b21'
      })
    );
    // Base body
    machG.appendChild(
      el('rect', {
        x: baseLeft,
        y: 318,
        width: baseW,
        height: 30,
        rx: 4,
        fill: 'url(#grad-blue)',
        stroke: '#0f2942',
        'stroke-width': 2
      })
    );
    // Ground emergency lowering handle (red)
    machG.appendChild(el('circle', { cx: baseLeft + 18, cy: 333, r: 5.5, fill: '#ef4444', stroke: '#fff', 'stroke-width': 1.2 }));
    machG.appendChild(
      el('text', { x: ax, y: 337, fill: '#f8fafc', 'font-family': 'JetBrains Mono, monospace', 'font-size': 10, 'font-weight': 800, 'text-anchor': 'middle' }, [
        'NKHS · AWP-06'
      ])
    );

    // 4 Non-marking Solid Wheels
    const wheelAngle = v.drive * 3.5;
    [baseLeft + 20, baseLeft + baseW - 20].forEach((wx) => {
      const wg = el('g', { transform: `translate(${wx}, 352) rotate(${wheelAngle})` });
      wg.appendChild(el('circle', { r: 13, fill: '#cbd5e1', stroke: '#334155', 'stroke-width': 2.5 }));
      wg.appendChild(el('circle', { r: 6, fill: '#1e293b' }));
      wg.appendChild(el('line', { x1: -6, y1: 0, x2: 6, y2: 0, stroke: '#94a3b8', 'stroke-width': 1.5 }));
      machG.appendChild(wg);
    });

    // 3. Synchronized 3-Tier Scissor X-Link Geometry
    const tiers = 3;
    const h = totalH / tiers;
    const barL = 114;
    const halfW = Math.sqrt(Math.max(400, barL * barL - h * h)) / 2;

    // Central hydraulic lifting cylinder between Tier 1 bottom-left and Tier 2 top-right
    drawHydraulicCylinder(machG, ax - halfW * 0.45, 318 - h * 0.25, ax + halfW * 0.42, 318 - h * 1.95, 0.56, 10);

    for (let i = 0; i < tiers; i++) {
      const yBot = 318 - i * h;
      const yTop = 318 - (i + 1) * h;
      // Back arm
      machG.appendChild(
        el('line', {
          x1: ax - halfW,
          y1: yBot,
          x2: ax + halfW,
          y2: yTop,
          stroke: '#334155',
          'stroke-width': 8,
          'stroke-linecap': 'round'
        })
      );
      // Front arm
      machG.appendChild(
        el('line', {
          x1: ax + halfW,
          y1: yBot,
          x2: ax - halfW,
          y2: yTop,
          stroke: '#64748b',
          'stroke-width': 8,
          'stroke-linecap': 'round'
        })
      );
      // Center pin
      machG.appendChild(el('circle', { cx: ax, cy: (yBot + yTop) / 2, r: 4, fill: '#e5a00d', stroke: '#171b21', 'stroke-width': 1.4 }));
      // Corner pins
      machG.appendChild(el('circle', { cx: ax - halfW, cy: yTop, r: 3.5, fill: '#e2e8f0', stroke: '#171b21', 'stroke-width': 1.2 }));
      machG.appendChild(el('circle', { cx: ax + halfW, cy: yTop, r: 3.5, fill: '#e2e8f0', stroke: '#171b21', 'stroke-width': 1.2 }));
    }

    // 4. Work Platform + Extendable Deck + Safety Guardrails
    const platLeft = ax - 74;
    const platRight = ax + 74;
    const extRight = platRight + extPx;
    const railTop = platY - 46;

    // Extendable deck under-rails & floor
    if (extPx > 2) {
      machG.appendChild(el('rect', { x: platRight - 6, y: platY - 6, width: extPx + 6, height: 10, fill: '#e5a00d', stroke: '#171b21' }));
      machG.appendChild(el('line', { x1: platRight, y1: railTop + 4, x2: extRight, y2: railTop + 4, stroke: '#f2b729', 'stroke-width': 3.5 }));
      machG.appendChild(el('line', { x1: platRight, y1: railTop + 24, x2: extRight, y2: railTop + 24, stroke: '#f2b729', 'stroke-width': 2.5 }));
      machG.appendChild(el('line', { x1: extRight, y1: railTop + 4, x2: extRight, y2: platY + 2, stroke: '#f2b729', 'stroke-width': 4 }));
    }

    // Main platform deck & toe-board
    machG.appendChild(el('rect', { x: platLeft, y: platY - 8, width: 148, height: 12, rx: 2, fill: 'url(#grad-blue)', stroke: '#0f2942', 'stroke-width': 1.6 }));
    // Safety Guardrails
    machG.appendChild(el('line', { x1: platLeft, y1: railTop, x2: platRight, y2: railTop, stroke: '#60a5fa', 'stroke-width': 4 }));
    machG.appendChild(el('line', { x1: platLeft, y1: railTop + 22, x2: platRight, y2: railTop + 22, stroke: '#60a5fa', 'stroke-width': 2.5 }));
    [platLeft, ax, platRight].forEach((rx) => {
      machG.appendChild(el('line', { x1: rx, y1: railTop, x2: rx, y2: platY - 6, stroke: '#60a5fa', 'stroke-width': 3.5 }));
    });

    // Harness anchor lanyard icon on railing when checked
    if (m.harnessChecked) {
      machG.appendChild(el('path', { d: `M ${ax - 12} ${railTop + 22} Q ${ax + 4} ${railTop + 36} ${ax + 18} ${railTop + 22}`, fill: 'none', stroke: '#34c785', 'stroke-width': 2.5 }));
      machG.appendChild(el('circle', { cx: ax - 12, cy: railTop + 22, r: 4, fill: '#34c785' }));
    }

    // Upper control box on front right rail
    machG.appendChild(el('rect', { x: extRight - 14, y: railTop - 6, width: 18, height: 14, rx: 2, fill: '#171b21', stroke: '#f2b729', 'stroke-width': 1.5 }));
    machG.appendChild(el('circle', { cx: extRight - 5, cy: railTop + 1, r: 3, fill: '#ef4444' }));

    // 5. Check Reachability to Overhead Inspection Box
    const inHorizRange = extRight >= 580 && platLeft <= 670;
    const inVertRange = v.height >= 4.7 && v.height <= 5.8;
    const safetyReady = m.harnessChecked && m.levelChecked;
    const canInspect = safetyReady && inHorizRange && inVertRange;

    // Update inspect button state dynamically if rendered
    const inspectBtn = document.getElementById('btn-aerial-inspect');
    if (inspectBtn) {
      inspectBtn.disabled = !canInspect;
      inspectBtn.textContent = m.inspected
        ? '✓ 已完成高空配電箱檢修'
        : canInspect
          ? '✓ 已就位！點此執行高空檢修確認'
          : '請先完成工安檢核並升至檢修箱旁 (4.7–5.8m)';
    }

    updateTelemetry([
      { label: '作業平台高度', val: `${v.height.toFixed(1)} m`, tone: inVertRange ? 'is-safe' : '' },
      { label: '延伸甲板伸出', val: `+${v.deck.toFixed(2)} m`, tone: '' },
      { label: '防傾保護桿', val: v.height > 0.4 ? '已展開鎖定' : '收合待命', tone: v.height > 0.4 ? 'is-safe' : '' },
      { label: '工安互鎖狀態', val: safetyReady ? '安全允許舉升 ✓' : '舉升上限鎖定', tone: safetyReady ? 'is-safe' : 'is-warn' }
    ]);

    const done = labState.completedMissions.aerial;
    let missionDesc = '步驟 1：國際工安優先！請先勾選右側「背負式安全帶」與「地面水平確認」以解除 1.2m 舉升鎖定。';
    if (safetyReady && !canInspect && !done) {
      missionDesc = '步驟 2：向右移動底盤、升起剪刀機構至 4.7–5.8m，並伸出延伸甲板靠近「高空檢修點」！';
    } else if (canInspect && !done) {
      missionDesc = '步驟 3（已精準就位！）：點擊右側控制面板的「執行高空檢修確認」按鈕完成任務！';
    } else if (done) {
      missionDesc = '挑戰完成！您已確實執行高空工安檢核並安全完成 5.2m 工場高空設備檢修！';
    }
    updateMissionBar('國際工安高空檢修實習', missionDesc, done);

    renderHotspots([
      { id: 1, x: extRight - 18, y: railTop + 26 },
      { id: 2, x: ax + 14 + extPx * 0.25, y: platY - 24 },
      { id: 3, x: ax, y: 318 - totalH * 0.5 },
      { id: 4, x: ax, y: 348 + potholeDrop },
      { id: 5, x: baseLeft + 18, y: 333 }
    ]);
  }

  /* ------------------------------------------------------------------------
     Shared Simulator UI Helpers
     ------------------------------------------------------------------------ */
  function renderHotspots(points) {
    const g = document.getElementById('svg-hotspots');
    g.innerHTML = '';
    if (!labState.showHotspots) return;

    points.forEach((pt) => {
      const isSelected = labState.selectedPart === pt.id;
      const hg = el('g', {
        class: `svg-hotspot${isSelected ? ' is-selected' : ''}`,
        transform: `translate(${pt.x}, ${pt.y})`,
        role: 'button',
        tabindex: '0',
        'aria-label': `查看構造編號 ${pt.id}`
      });

      hg.appendChild(el('circle', { class: 'hs-ring', r: isSelected ? 19 : 16 }));
      hg.appendChild(el('circle', { class: 'hs-core', r: 11.5 }));
      hg.appendChild(el('text', { class: 'hs-num', y: 0.5 }, [String(pt.id)]));

      hg.addEventListener('click', (e) => {
        e.stopPropagation();
        selectPart(pt.id);
      });
      hg.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectPart(pt.id);
        }
      });

      g.appendChild(hg);
    });
  }

  function updateTelemetry(cells) {
    const bar = document.getElementById('telemetry-bar');
    if (!bar) return;
    bar.innerHTML = cells
      .map(
        (c) => `
      <div class="telemetry-cell">
        <span class="telemetry-label">${c.label}</span>
        <span class="telemetry-value ${c.tone || ''}">${c.val}</span>
      </div>
    `
      )
      .join('');
  }

  function updateMissionBar(title, desc, isComplete) {
    const bar = document.getElementById('mission-bar');
    if (!bar) return;
    bar.innerHTML = `
      <div class="mission-info">
        <span class="mission-tag ${isComplete ? 'is-complete' : ''}">${isComplete ? '已完成 ✓' : '實習任務'}</span>
        <div class="mission-text">
          <strong>${title}</strong>
          <small>${desc}</small>
        </div>
      </div>
    `;
  }

  function markMissionComplete(machineId) {
    if (labState.completedMissions[machineId]) return;
    labState.completedMissions[machineId] = true;
    updateProgressUI();
  }

  function updateProgressUI() {
    const ids = ['excavator', 'forklift', 'skidsteer', 'aerial'];
    const doneCount = ids.filter((id) => labState.completedMissions[id]).length;
    const countEl = document.getElementById('lab-progress-count');
    if (countEl) countEl.textContent = `${doneCount} / 4`;

    ids.forEach((id) => {
      const dot = document.querySelector(`[data-dot="${id}"]`);
      const badge = document.querySelector(`[data-status-badge="${id}"]`);
      if (dot) dot.classList.toggle('is-done', labState.completedMissions[id]);
      if (badge) {
        if (labState.completedMissions[id]) {
          badge.textContent = '已完成 ✓';
          badge.classList.remove('is-new');
          badge.classList.add('is-done');
        }
      }
    });
  }

  function selectPart(partId) {
    labState.selectedPart = partId;
    renderPartInspector();
    renderActiveMachine();
  }

  function renderPartInspector() {
    const machine = MACHINES[labState.activeMachine];
    const pillsEl = document.getElementById('part-pills');
    const detailEl = document.getElementById('part-detail');
    if (!machine || !pillsEl || !detailEl) return;

    pillsEl.innerHTML = machine.parts
      .map(
        (p) => `
      <button
        type="button"
        class="part-pill${p.id === labState.selectedPart ? ' is-selected' : ''}"
        data-part-id="${p.id}"
        role="tab"
        aria-selected="${p.id === labState.selectedPart ? 'true' : 'false'}"
      >
        <span class="part-pill-num">0${p.id}</span>
        <span>${p.short || p.name}</span>
      </button>
    `
      )
      .join('');

    pillsEl.querySelectorAll('.part-pill').forEach((btn) => {
      btn.addEventListener('click', () => selectPart(Number(btn.dataset.partId)));
    });

    const active = machine.parts.find((p) => p.id === labState.selectedPart) || machine.parts[0];
    detailEl.innerHTML = `
      <h4>0${active.id} · ${active.name}</h4>
      <p class="part-detail-desc">${active.desc}</p>
      <div class="part-meta-grid">
        <div class="part-meta-item">
          <strong>南港高工課程對應</strong>
          <span>${active.practice}</span>
        </div>
        <div class="part-meta-item">
          <strong>工場實習安全守則</strong>
          <span>${active.safety}</span>
        </div>
      </div>
    `;
  }

  function formatControlReadout(machineId, ctrl, val) {
    if (machineId === 'forklift' && ctrl.key === 'lift') {
      return `${((val / 175) * 3.0).toFixed(2)} m`;
    }
    if (ctrl.step < 1) {
      return `${Number(val).toFixed(ctrl.step === 0.05 ? 2 : 1)} ${ctrl.unit}`;
    }
    return `${Math.round(Number(val))} ${ctrl.unit}`;
  }

  function renderControlsForMachine() {
    const machine = MACHINES[labState.activeMachine];
    const container = document.getElementById('controls-container');
    const safetyContainer = document.getElementById('safety-container');
    if (!machine || !container || !safetyContainer) return;

    const currentVals = labState.values[machine.id];
    container.innerHTML = machine.controls
      .map(
        (c) => `
      <div class="control-row">
        <div class="control-label-line">
          <label class="control-label" for="ctrl-${machine.id}-${c.key}">${c.label}</label>
          <span class="control-readout" id="readout-${machine.id}-${c.key}">${formatControlReadout(machine.id, c, currentVals[c.key])}</span>
        </div>
        <input
          type="range"
          class="industrial-range"
          id="ctrl-${machine.id}-${c.key}"
          data-ctrl-key="${c.key}"
          min="${c.min}"
          max="${c.max}"
          step="${c.step}"
          value="${currentVals[c.key]}"
        />
      </div>
    `
      )
      .join('');

    container.querySelectorAll('input[type="range"]').forEach((input) => {
      input.addEventListener('input', () => {
        stopDemo();
        const key = input.dataset.ctrlKey;
        let nextVal = parseFloat(input.value);

        // Aerial Work Platform real Safety Interlock!
        if (machine.id === 'aerial' && key === 'height') {
          const am = labState.missions.aerial;
          if ((!am.harnessChecked || !am.levelChecked) && nextVal > 1.2) {
            nextVal = 1.2;
            input.value = '1.2';
            am.interlockWarn = true;
            renderSafetyBox();
          } else {
            am.interlockWarn = false;
          }
        }

        labState.values[machine.id][key] = nextVal;
        const ctrlDef = machine.controls.find((c) => c.key === key);
        const ro = document.getElementById(`readout-${machine.id}-${key}`);
        if (ro && ctrlDef) ro.textContent = formatControlReadout(machine.id, ctrlDef, nextVal);
        renderActiveMachine();
      });
    });

    renderSafetyBox();
  }

  function renderSafetyBox() {
    const safetyContainer = document.getElementById('safety-container');
    if (!safetyContainer) return;
    const id = labState.activeMachine;

    if (id === 'forklift') {
      const m = labState.missions.forklift;
      safetyContainer.innerHTML = `
        <div class="safety-box">
          <label class="safety-check">
            <input type="checkbox" id="chk-forklift-precheck" ${m.preCheckDone ? 'checked' : ''} />
            <span>完成「作業前點檢」（煞車、貨叉、油管無漏油、開啟警示燈）</span>
          </label>
          <div class="safety-alert ${m.preCheckDone ? 'is-safe' : ''}">
            ${m.preCheckDone ? '警示燈已亮起，符合堆高機實習安全作業標準！' : '依重機科實習規定，上機前須穿反光背心並完成點檢。'}
          </div>
        </div>
      `;
      document.getElementById('chk-forklift-precheck').addEventListener('change', (e) => {
        m.preCheckDone = e.target.checked;
        if (m.preCheckDone && m.palletOnRack) {
          markMissionComplete('forklift');
        }
        renderSafetyBox();
        renderActiveMachine();
      });
    } else if (id === 'aerial') {
      const m = labState.missions.aerial;
      const ready = m.harnessChecked && m.levelChecked;
      safetyContainer.innerHTML = `
        <div class="safety-box">
          <label class="safety-check">
            <input type="checkbox" id="chk-aerial-harness" ${m.harnessChecked ? 'checked' : ''} />
            <span>已佩戴全身背負式安全帶並勾掛平台安全繫固點</span>
          </label>
          <label class="safety-check">
            <input type="checkbox" id="chk-aerial-level" ${m.levelChecked ? 'checked' : ''} />
            <span>已確認作業地面堅實平坦（底盤傾角 &lt; 2°）</span>
          </label>
          <div class="safety-alert ${ready ? 'is-safe' : ''}">
            ${
              ready
                ? '安全互鎖已解除！可安全舉升至 6.0m 並進行高空作業。'
                : m.interlockWarn
                  ? '⚠ 工安互鎖已介入：未完成安全帶與水平確認，平台限制舉升於 1.2m！'
                  : '請先勾選上方兩項國際高空工安檢核，即可解除 1.2m 舉升限制。'
            }
          </div>
          <button type="button" class="btn btn-primary" id="btn-aerial-inspect" style="width:100%; padding:10px 14px; font-size:0.86rem;">
            請先完成工安檢核並升至檢修箱旁
          </button>
        </div>
      `;

      document.getElementById('chk-aerial-harness').addEventListener('change', (e) => {
        m.harnessChecked = e.target.checked;
        m.interlockWarn = false;
        renderSafetyBox();
        renderActiveMachine();
      });
      document.getElementById('chk-aerial-level').addEventListener('change', (e) => {
        m.levelChecked = e.target.checked;
        m.interlockWarn = false;
        renderSafetyBox();
        renderActiveMachine();
      });
      document.getElementById('btn-aerial-inspect').addEventListener('click', () => {
        m.inspected = true;
        markMissionComplete('aerial');
        renderActiveMachine();
      });
    } else if (id === 'skidsteer') {
      safetyContainer.innerHTML = `
        <div class="safety-box">
          <button type="button" class="tool-btn" id="btn-skid-spin" style="justify-content:center; width:100%;">
            ↻ 體驗小山貓「原地 360° 差速轉向」輪胎連動
          </button>
        </div>
      `;
      document.getElementById('btn-skid-spin').addEventListener('click', () => {
        let steps = 16;
        function spinStep() {
          if (steps <= 0 || labState.activeMachine !== 'skidsteer') return;
          labState.missions.skidsteer.spinDir += 1;
          renderActiveMachine();
          steps -= 1;
          requestAnimationFrame(spinStep);
        }
        spinStep();
      });
    } else {
      safetyContainer.innerHTML = '';
    }
  }

  function syncSlidersToState() {
    const id = labState.activeMachine;
    const machine = MACHINES[id];
    const vals = labState.values[id];
    machine.controls.forEach((c) => {
      const input = document.getElementById(`ctrl-${id}-${c.key}`);
      const ro = document.getElementById(`readout-${id}-${c.key}`);
      if (input) input.value = vals[c.key];
      if (ro) ro.textContent = formatControlReadout(id, c, vals[c.key]);
    });
  }

  function renderActiveMachine() {
    renderBackdrop(labState.activeMachine);
    if (labState.activeMachine === 'excavator') renderExcavator();
    else if (labState.activeMachine === 'forklift') renderForklift();
    else if (labState.activeMachine === 'skidsteer') renderSkidSteer();
    else if (labState.activeMachine === 'aerial') renderAerial();
  }

  /* ------------------------------------------------------------------------
     One-Click Animated Standard Operating Demo per Machine
     ------------------------------------------------------------------------ */
  function stopDemo() {
    labState.demoRunning = false;
    if (labState.demoTimer) {
      cancelAnimationFrame(labState.demoTimer);
      labState.demoTimer = null;
    }
    const demoBtn = document.getElementById('btn-run-demo');
    if (demoBtn) demoBtn.textContent = '▶ 一鍵示範動作';
  }

  function runDemoSequence() {
    if (labState.demoRunning) {
      stopDemo();
      return;
    }

    const id = labState.activeMachine;
    labState.demoRunning = true;
    const demoBtn = document.getElementById('btn-run-demo');
    if (demoBtn) demoBtn.textContent = '■ 停止示範';

    let keyframes = [];
    if (id === 'excavator') {
      labState.missions.excavator.hasSoil = false;
      keyframes = [
        { vals: { travel: 48, boom: -22, stick: 86, bucket: 10 }, dur: 900 },
        { vals: { travel: 48, boom: -18, stick: 92, bucket: 76 }, dur: 750 },
        { vals: { travel: 88, boom: -42, stick: 56, bucket: 72 }, dur: 1100 },
        { vals: { travel: 88, boom: -34, stick: 48, bucket: -8 }, dur: 700 },
        { vals: { ...MACHINES.excavator.defaults }, dur: 900 }
      ];
    } else if (id === 'forklift') {
      labState.missions.forklift.preCheckDone = true;
      labState.missions.forklift.carryingPallet = false;
      labState.missions.forklift.palletOnRack = false;
      labState.missions.forklift.palletX = 438;
      renderSafetyBox();
      keyframes = [
        { vals: { drive: 185, lift: 4, tilt: 0 }, dur: 950 },
        { vals: { drive: 185, lift: 34, tilt: -4 }, dur: 650 },
        { vals: { drive: 340, lift: 136, tilt: -4 }, dur: 1150 },
        { vals: { drive: 342, lift: 130, tilt: 0 }, dur: 650 },
        { vals: { drive: 200, lift: 22, tilt: 0 }, dur: 850 }
      ];
    } else if (id === 'skidsteer') {
      labState.missions.skidsteer.hasGravel = false;
      keyframes = [
        { vals: { drive: 155, arm: 4, dump: 2 }, dur: 900 },
        { vals: { drive: 170, arm: 10, dump: -16 }, dur: 650 },
        { vals: { drive: 258, arm: 54, dump: -14 }, dur: 1150 },
        { vals: { drive: 262, arm: 54, dump: 44 }, dur: 700 },
        { vals: { ...MACHINES.skidsteer.defaults }, dur: 950 }
      ];
    } else if (id === 'aerial') {
      labState.missions.aerial.harnessChecked = true;
      labState.missions.aerial.levelChecked = true;
      labState.missions.aerial.interlockWarn = false;
      renderSafetyBox();
      keyframes = [
        { vals: { drive: 185, height: 0.6, deck: 0 }, dur: 850 },
        { vals: { drive: 185, height: 5.2, deck: 0.85 }, dur: 1300 }
      ];
    }

    let stepIdx = 0;
    let startVals = { ...labState.values[id] };
    let stepStart = performance.now();

    function tick(now) {
      if (!labState.demoRunning || labState.activeMachine !== id) {
        stopDemo();
        return;
      }

      const kf = keyframes[stepIdx];
      const t = clamp((now - stepStart) / kf.dur, 0, 1);
      // Smooth easeInOutCubic
      const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

      Object.keys(kf.vals).forEach((k) => {
        labState.values[id][k] = Number(lerp(startVals[k], kf.vals[k], ease).toFixed(2));
      });

      syncSlidersToState();
      renderActiveMachine();

      if (t >= 1) {
        stepIdx += 1;
        if (stepIdx >= keyframes.length) {
          if (id === 'aerial') {
            labState.missions.aerial.inspected = true;
            markMissionComplete('aerial');
            renderActiveMachine();
          }
          stopDemo();
          return;
        }
        startVals = { ...labState.values[id] };
        stepStart = now;
      }

      labState.demoTimer = requestAnimationFrame(tick);
    }

    labState.demoTimer = requestAnimationFrame(tick);
  }

  function resetCurrentMachine() {
    stopDemo();
    const id = labState.activeMachine;
    labState.values[id] = { ...MACHINES[id].defaults };
    if (id === 'excavator') {
      labState.missions.excavator.hasSoil = false;
    } else if (id === 'forklift') {
      labState.missions.forklift.carryingPallet = false;
      labState.missions.forklift.palletOnRack = false;
      labState.missions.forklift.palletX = 438;
    } else if (id === 'skidsteer') {
      labState.missions.skidsteer.hasGravel = false;
    } else if (id === 'aerial') {
      labState.missions.aerial.interlockWarn = false;
      labState.missions.aerial.inspected = false;
    }
    syncSlidersToState();
    renderSafetyBox();
    renderActiveMachine();
  }

  function switchMachine(machineId) {
    stopDemo();
    labState.activeMachine = machineId;
    labState.selectedPart = 1;

    document.querySelectorAll('.machine-tab').forEach((tab) => {
      tab.setAttribute('aria-selected', tab.dataset.machine === machineId ? 'true' : 'false');
    });

    const m = MACHINES[machineId];
    document.getElementById('stage-machine-name').textContent = m.name;
    document.getElementById('stage-model-code').textContent = m.code;

    renderControlsForMachine();
    renderPartInspector();
    renderActiveMachine();
  }

  function initMachineryLab() {
    document.querySelectorAll('.machine-tab').forEach((tab) => {
      tab.addEventListener('click', () => switchMachine(tab.dataset.machine));
    });

    const hsBtn = document.getElementById('btn-toggle-hotspots');
    hsBtn.addEventListener('click', () => {
      labState.showHotspots = !labState.showHotspots;
      hsBtn.classList.toggle('is-active', labState.showHotspots);
      hsBtn.setAttribute('aria-pressed', String(labState.showHotspots));
      hsBtn.textContent = labState.showHotspots ? '顯示構造標註' : '已隱藏構造標註';
      renderActiveMachine();
    });

    document.getElementById('btn-run-demo').addEventListener('click', runDemoSequence);
    document.getElementById('btn-reset-machine').addEventListener('click', resetCurrentMachine);

    switchMachine('excavator');
    updateProgressUI();
  }

  /* ========================================================================
     MODULE 3: 三年課程與國家證照互動地圖
     ======================================================================== */
  function initRoadmap() {
    const gradeTabs = document.querySelectorAll('.grade-btn');
    const mainEl = document.getElementById('roadmap-main');
    const skillTitleEl = document.getElementById('skill-panel-title');
    const metersEl = document.getElementById('skill-meters');
    const quoteEl = document.getElementById('student-quote');
    let expandedCourseIdx = 0;

    function renderGrade(gradeKey) {
      const data = ROADMAP_DATA[gradeKey];
      if (!data) return;
      expandedCourseIdx = 0;

      gradeTabs.forEach((btn) => {
        btn.setAttribute('aria-selected', btn.dataset.grade === gradeKey ? 'true' : 'false');
      });

      function paintCourses() {
        mainEl.innerHTML = `
          <div class="roadmap-stage-head">
            <h3>${data.title}</h3>
            <span class="roadmap-theme-badge">${data.badge}</span>
          </div>
          <p class="roadmap-summary">${data.summary}</p>

          <div class="course-list">
            ${data.courses
              .map((c, idx) => {
                const isExp = idx === expandedCourseIdx;
                return `
                <button
                  type="button"
                  class="course-card${isExp ? ' is-expanded' : ''}"
                  data-course-idx="${idx}"
                  aria-expanded="${isExp ? 'true' : 'false'}"
                >
                  <div class="course-card-top">
                    <span class="course-type${c.isPractice ? ' is-practice' : ''}">${c.type}</span>
                    <span class="course-chevron" aria-hidden="true">▼</span>
                  </div>
                  <span class="course-name">${c.name}</span>
                  <span class="course-brief">${c.brief}</span>
                  ${isExp ? `<div class="course-detail"><strong>深度解析：</strong>${c.detail}</div>` : ''}
                </button>
              `;
              })
              .join('')}
          </div>

          <h4 class="cert-section-title">本年級對應輔導之國家技術士證照與技能訓練</h4>
          <div class="cert-list">
            ${data.certs
              .map(
                (cert) => `
              <div class="cert-item">
                <div class="cert-left">
                  <span class="cert-name">${cert.name}</span>
                  <span class="cert-note">${cert.note}</span>
                </div>
                <span class="cert-level">${cert.level}</span>
              </div>
            `
              )
              .join('')}
          </div>
        `;

        mainEl.querySelectorAll('.course-card').forEach((card) => {
          card.addEventListener('click', () => {
            const idx = Number(card.dataset.courseIdx);
            expandedCourseIdx = expandedCourseIdx === idx ? -1 : idx;
            paintCourses();
          });
        });
      }

      paintCourses();

      // Update Skill Growth Bars
      const gradeName = gradeKey === 'g1' ? '高一' : gradeKey === 'g2' ? '高二' : '高三';
      skillTitleEl.textContent = `${gradeName}核心能力養成指標`;
      metersEl.innerHTML = data.skills
        .map(
          (s) => `
        <div>
          <div class="skill-meter-head">
            <span>${s.name}</span>
            <span class="skill-meter-val">${s.val}%</span>
          </div>
          <div class="skill-track">
            <div class="skill-fill" style="width: ${s.val}%"></div>
          </div>
        </div>
      `
        )
        .join('');

      // Update Student Quote
      quoteEl.innerHTML = `
        <blockquote>${data.quote.text}</blockquote>
        <figcaption>— ${data.quote.author}</figcaption>
      `;
    }

    gradeTabs.forEach((btn) => {
      btn.addEventListener('click', () => renderGrade(btn.dataset.grade));
    });

    renderGrade('g1');
  }

  /* ========================================================================
     MODULE 4: 升學進路、產學與實習工場切換
     ======================================================================== */
  function initPathways() {
    const tabs = document.querySelectorAll('.pathway-tab');
    const grid = document.getElementById('pathway-grid');
    if (!grid || !tabs.length) return;

    function renderPathway(key) {
      const items = PATHWAY_DATA[key];
      if (!items) return;

      tabs.forEach((t) => {
        t.setAttribute('aria-selected', t.dataset.pathway === key ? 'true' : 'false');
      });

      grid.innerHTML = items
        .map(
          (item) => `
        <article class="pathway-card">
          <span class="pathway-code">${item.code}</span>
          <h3>${item.title}</h3>
          <p>${item.desc}</p>
          <div class="pathway-tags">
            ${item.tags.map((tg) => `<span class="pathway-tag">${tg}</span>`).join('')}
          </div>
        </article>
      `
        )
        .join('');
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => renderPathway(tab.dataset.pathway));
    });

    renderPathway('study');
  }

  /* ========================================================================
     MODULE 5: 招生問答手風琴與分類篩選 + 行動導覽列
     ======================================================================== */
  function initFAQ() {
    const filterBtns = document.querySelectorAll('.faq-filter-btn');
    const listEl = document.getElementById('faq-list');
    if (!listEl) return;

    let currentFilter = 'all';
    let openIndex = 0;

    function renderFAQ() {
      const filtered = currentFilter === 'all' ? FAQ_DATA : FAQ_DATA.filter((item) => item.cat === currentFilter);

      listEl.innerHTML = filtered
        .map((item, idx) => {
          const isOpen = idx === openIndex;
          return `
          <div class="faq-item">
            <button
              type="button"
              class="faq-trigger"
              id="faq-q-${idx}"
              aria-expanded="${isOpen ? 'true' : 'false'}"
              aria-controls="faq-a-${idx}"
              data-faq-idx="${idx}"
            >
              <span class="faq-q-left">
                <span class="faq-q-badge">${item.catLabel}</span>
                <span>${item.q}</span>
              </span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-answer" id="faq-a-${idx}" role="region" aria-labelledby="faq-q-${idx}" ${isOpen ? '' : 'hidden'}>
              ${item.a}
            </div>
          </div>
        `;
        })
        .join('');

      listEl.querySelectorAll('.faq-trigger').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.faqIdx);
          openIndex = openIndex === idx ? -1 : idx;
          renderFAQ();
        });
      });
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentFilter = btn.dataset.faqFilter;
        openIndex = 0;
        filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        renderFAQ();
      });
    });

    renderFAQ();
  }

  function initMobileNav() {
    const toggle = document.getElementById('mobile-nav-toggle');
    const nav = document.getElementById('primary-nav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ========================================================================
     Initialize Everything on DOM Ready
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    initMobileNav();
    initCompareSection();
    initMachineryLab();
    initRoadmap();
    initPathways();
    initFAQ();
  });
})();
