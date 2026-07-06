export type UsageCategory =
  | "commercial"
  | "hotel"
  | "residential"
  | "residential_luxury"
  | "hospital"
  | "airport"
  | "metro"
  | "mall"
  | "office"
  | "industrial"
  | "observation"
  | "freight"
  | "villa";

export type NarrativeStyle =
  | "technical"
  | "premium"
  | "energy"
  | "safety"
  | "smart";

export interface DescriptionTemplate {
  id: string;
  category: UsageCategory;
  style: NarrativeStyle;
  titleEn: string;
  titleZh: string;
  en: string;
  zh: string;
  features: string[];
}

export const categoryLabelKey: Record<UsageCategory, string> = {
  commercial: "cat_commercial",
  hotel: "cat_hotel",
  residential: "cat_residential",
  residential_luxury: "cat_residential_luxury",
  hospital: "cat_hospital",
  airport: "cat_airport",
  metro: "cat_metro",
  mall: "cat_mall",
  office: "cat_office",
  industrial: "cat_industrial",
  observation: "cat_observation",
  freight: "cat_freight",
  villa: "cat_villa",
};

export const styleLabelKey: Record<NarrativeStyle, string> = {
  technical: "style_technical",
  premium: "style_premium",
  energy: "style_energy",
  safety: "style_safety",
  smart: "style_smart",
};

// Category → suggested Usage string on the poster (English, since poster is EN)
export const categoryUsageEn: Record<UsageCategory, string> = {
  commercial: "Commercial Complex",
  hotel: "Hotel",
  residential: "Residential",
  residential_luxury: "Luxury Residential",
  hospital: "Healthcare",
  airport: "Airport",
  metro: "Metro & Rail",
  mall: "Shopping Mall",
  office: "Office",
  industrial: "Industrial",
  observation: "Observation",
  freight: "Freight",
  villa: "Villa",
};

export const descriptionTemplates: DescriptionTemplate[] = [
  {
    id: "commercial-premium-01",
    category: "commercial",
    style: "premium",
    titleEn: "Grade-A CBD Landmark",
    titleZh: "CBD 甲级地标塔楼",
    en: "Situated in the heart of the CBD, this 320 m mixed-use tower deploys a fleet of gearless PMSM elevators with destination-dispatch group control, delivering sub-30 s average waiting time for 20,000 daily occupants. Marble-lined cabins, silent VVVF drives and IoT-enabled predictive maintenance define a first-class vertical experience for premium tenants.",
    zh: "项目位于城市 CBD 核心，320 米超高层塔楼配置永磁同步无齿轮电梯群，采用目的选层调度，日均 2 万人流平均候梯低于 30 秒。石材轿厢、静音 VVVF 变频驱动与物联预测性维护，为高端租户提供一流的垂直体验。",
    features: [
      "Destination Dispatch",
      "Silent VVVF Drive",
      "IoT Predictive Maintenance",
      "Marble Cabin",
      "Sub-30s Wait",
      "Grade-A Finish",
    ],
  },
  {
    id: "commercial-technical-01",
    category: "commercial",
    style: "technical",
    titleEn: "High-Rise CBD Tower",
    titleZh: "超高层 CBD 商务塔楼",
    en: "The 268 m tower is served by 24 gearless PMSM elevators running at 7.0 m/s with a double-deck shuttle to the sky lobby. VVVF closed-loop drives, ARD emergency operation and UCMP unintended-movement protection ensure code-compliant reliability, while an AI group-control algorithm optimises car allocation across ten zones.",
    zh: "268 米塔楼共配置 24 台永磁同步无齿轮电梯，运行速度 7.0 m/s，其中双层轿厢穿梭梯直达空中大堂。VVVF 闭环变频驱动、ARD 停电应急平层与 UCMP 意外移动保护满足国际规范，AI 群控算法在十个分区间优化调度。",
    features: [
      "7.0 m/s High Speed",
      "Double-Deck Shuttle",
      "VVVF Closed-Loop",
      "ARD Emergency",
      "UCMP Protection",
      "10-Zone Group Control",
    ],
  },
  {
    id: "hotel-premium-01",
    category: "hotel",
    style: "premium",
    titleEn: "Five-Star Waterfront Hotel",
    titleZh: "五星级滨水酒店",
    en: "For this 380-key waterfront resort, whisper-quiet gearless PMSM elevators glide at under 45 dB, wrapped in bronze-etched panels and fabric-inlay ceilings. A guest-priority group-control mode, RFID keycard access and touchless destination call deliver a signature arrival ritual expected of the world's leading hospitality brands.",
    zh: "为拥有 380 间客房的滨水度假酒店打造，无齿轮永磁同步驱动运行噪音低于 45 dB。轿厢采用蚀刻青铜壁板与织物暗纹吊顶，宾客优先群控模式、RFID 房卡权限与非接触目的呼梯，共同呈现顶级酒店专属的到达仪式感。",
    features: [
      "Under 45 dB",
      "Bronze-Etched Cabin",
      "Guest Priority Mode",
      "RFID Keycard",
      "Touchless Call",
      "5-Star Finish",
    ],
  },
  {
    id: "hotel-smart-01",
    category: "hotel",
    style: "smart",
    titleEn: "Smart Business Hotel",
    titleZh: "智慧商务酒店",
    en: "A connected hospitality complex where BLE-enabled destination dispatch pairs with the guest app: rooms are pre-selected on check-in and the elevator meets the guest at the lobby without a button press. Cloud-based fleet analytics, remote firmware push and 24/7 IoT monitoring reduce trouble calls by more than half.",
    zh: "以 BLE 蓝牙目的选层与酒店 APP 深度联动：入住即预分配楼层，宾客抵达大堂时电梯已无接触到位。基于云平台的机群分析、远程固件推送与 7×24 小时物联监控，故障工单量下降超过五成。",
    features: [
      "BLE Destination Call",
      "App-Linked Access",
      "Cloud Fleet Analytics",
      "Remote Firmware Push",
      "24/7 IoT Monitoring",
      "Touchless Journey",
    ],
  },
  {
    id: "residential-safety-01",
    category: "residential",
    style: "safety",
    titleEn: "High-Rise Residential Community",
    titleZh: "高层住宅社区",
    en: "Twelve residential towers of 34 storeys share a fleet of MRL gearless elevators engineered around Seismic Grade 8 resilience, UCMP unintended-movement protection and ARD emergency levelling. Anti-fingerprint stainless finishes, fire-fighter service and CCTV ready cabins secure the daily commute of more than 3,600 households.",
    zh: "十二栋 34 层住宅塔楼共享一组无机房无齿轮电梯，按 8 度抗震设防设计，配备 UCMP 意外移动保护、ARD 停电应急平层。抗指纹不锈钢内装、消防员专用运行与预留 CCTV 摄像位，为 3600 余户业主提供安心通勤。",
    features: [
      "Seismic Grade 8",
      "UCMP Protection",
      "ARD Levelling",
      "Firefighter Service",
      "Anti-Fingerprint SS",
      "CCTV Ready",
    ],
  },
  {
    id: "residential-energy-01",
    category: "residential",
    style: "energy",
    titleEn: "Green Residential Estate",
    titleZh: "绿色低碳住宅",
    en: "Certified to national three-star green-building standards, the estate uses regenerative-drive gearless elevators that feed braking energy back into the grid, cutting elevator power use by 32%. LED sleep-mode lighting, sensor-off standby and machine-room-less design further shrink the operational carbon footprint of every ride.",
    zh: "项目取得国家绿色建筑三星认证，采用能量回馈型无齿轮电梯，将制动能量回送电网，电梯能耗下降 32%。LED 休眠照明、无人自动待机与无机房设计，进一步减少每一次乘梯的运行碳足迹。",
    features: [
      "Regenerative Drive",
      "32% Energy Saving",
      "LED Sleep Mode",
      "Standby Auto-Off",
      "MRL Design",
      "3-Star Green",
    ],
  },
  {
    id: "residential_luxury-premium-01",
    category: "residential_luxury",
    style: "premium",
    titleEn: "Ultra-Luxury Riverside Residences",
    titleZh: "顶级江景豪宅",
    en: "For a limited collection of 88 riverside residences, private-lobby elevators open directly into each apartment. Leather-clad cabins, hand-brushed brass reveals and hidden LED coves are matched with biometric access, silent 4.0 m/s gearless drives and a chauffeured-quality ride reserved for the world's most discerning owners.",
    zh: "88 席江景大宅专享一户一梯私家入户，轿厢采用皮革软包、手工拉丝黄铜嵌线与隐藏式灯槽。生物识别权限、静音 4.0 m/s 无齿轮驱动，为最挑剔的业主呈现如私人司机般静谧的乘坐体验。",
    features: [
      "Private Cab Access",
      "Leather Cabin",
      "Brushed Brass Trim",
      "Biometric Entry",
      "4.0 m/s Silent Drive",
      "One-Household-One-Car",
    ],
  },
  {
    id: "hospital-safety-01",
    category: "hospital",
    style: "safety",
    titleEn: "Tertiary General Hospital",
    titleZh: "三甲综合医院",
    en: "Serving a 2,000-bed tertiary hospital, the fleet includes wide-door bed-lift elevators with 2.5 m deep cabins for stretcher and ICU-transfer use. Antimicrobial stainless panels, HEPA-ready ventilation, priority medical override and UPS-backed emergency power keep critical vertical logistics running through any incident.",
    zh: "服务 2000 床位的三甲医院，配置宽门病床梯，轿厢深度 2.5 米，适用于担架及 ICU 转运。抗菌不锈钢壁板、可加装 HEPA 通风、医用优先运行与 UPS 应急供电，保障任何突发情况下垂直物流不间断。",
    features: [
      "Wide-Door Bed Lift",
      "Antimicrobial SS",
      "HEPA-Ready Vent",
      "Medical Priority",
      "UPS Emergency Power",
      "2.5 m Deep Cabin",
    ],
  },
  {
    id: "hospital-smart-01",
    category: "hospital",
    style: "smart",
    titleEn: "Smart Medical Campus",
    titleZh: "智慧医疗园区",
    en: "Across nine buildings, IoT-connected elevators integrate with the HIS and AGV robot dispatch: emergency codes trigger priority runs, and unmanned delivery robots share cabins outside peak hours. Real-time fleet dashboards and predictive maintenance guarantee 99.95% availability for a Level-A smart hospital.",
    zh: "跨九栋楼宇，物联电梯与 HIS 系统及 AGV 机器人调度深度融合：急救代码触发优先运行，非高峰时段无人配送机器人共享轿厢。实时机群大屏与预测性维护，保障 A 级智慧医院 99.95% 的可用率。",
    features: [
      "HIS Integration",
      "AGV Robot Sharing",
      "Emergency Priority Code",
      "Predictive Maintenance",
      "99.95% Uptime",
      "Fleet Dashboard",
    ],
  },
  {
    id: "airport-technical-01",
    category: "airport",
    style: "technical",
    titleEn: "International Airport Terminal",
    titleZh: "国际机场航站楼",
    en: "The new T3 terminal is fitted with heavy-duty gearless elevators rated 2,500 kg / 2.5 m/s and 1.4 m-wide travelators arranged in a Y-shaped concourse. Fire-service EN 81-72 compliance, seismic isolation and 24-hour continuous duty cycles are engineered around a 45 million annual passenger throughput.",
    zh: "T3 新航站楼采用重载无齿轮电梯，额定 2500 kg / 2.5 m/s，配 Y 型指廊 1.4 米宽自动人行道。满足 EN 81-72 消防梯规范、地震隔离与 24 小时连续运行，围绕年 4500 万旅客吞吐能力设计。",
    features: [
      "2500 kg Heavy Duty",
      "EN 81-72 Fire Service",
      "Seismic Isolation",
      "24h Continuous Duty",
      "Y-Concourse Layout",
      "45M PAX/Year",
    ],
  },
  {
    id: "metro-technical-01",
    category: "metro",
    style: "technical",
    titleEn: "Metro Interchange Station",
    titleZh: "地铁换乘枢纽站",
    en: "A four-line interchange handles 380,000 daily passengers with heavy-traffic public-transport elevators (EN 81-71 vandal resistant) and 45° escalators of 9,000 pph capacity. Stainless anti-graffiti panels, IP54 sealed control and a dual-supply architecture ensure rush-hour continuity even during single-line failure.",
    zh: "四线换乘枢纽日均 38 万客流，采用符合 EN 81-71 防破坏规范的公共交通电梯与 9000 人/时通过量的 45° 自动扶梯。防涂鸦不锈钢壁板、IP54 密封控制柜与双电源架构，即使单路电源故障仍可维持高峰通行。",
    features: [
      "EN 81-71 Vandal Resistant",
      "9000 pph Escalator",
      "IP54 Sealed",
      "Dual Power Supply",
      "Anti-Graffiti Panel",
      "380k Daily PAX",
    ],
  },
  {
    id: "mall-energy-01",
    category: "mall",
    style: "energy",
    titleEn: "Sustainable Retail Complex",
    titleZh: "可持续购物中心",
    en: "This LEED Gold retail complex pairs regenerative-drive elevators with 45° energy-saving escalators that automatically slow to crawl mode when idle, cutting escalator power draw by 42%. Integrated with the mall's BMS, the vertical fleet contributes measurable savings to the property's annual ESG report.",
    zh: "该 LEED 金级购物中心搭载能量回馈型电梯与 45° 节能自动扶梯，无人时自动进入慢行模式，扶梯能耗下降 42%。与商场 BMS 系统联网，垂直交通机群为项目年度 ESG 报告贡献可量化节能数据。",
    features: [
      "LEED Gold Ready",
      "42% Escalator Saving",
      "Regenerative Drive",
      "Idle Slow Mode",
      "BMS Integration",
      "ESG Reportable",
    ],
  },
  {
    id: "office-smart-01",
    category: "office",
    style: "smart",
    titleEn: "Smart Grade-A Office Tower",
    titleZh: "智慧甲级写字楼",
    en: "Tenants access the building through a QR/BLE mobile pass that pre-books their car; visitor management, turnstile and elevator dispatch are unified in a single API. Real-time occupancy analytics, lobby congestion prediction and after-hours energy scheduling turn the vertical fleet into an intelligent workplace utility.",
    zh: "租户通过二维码或蓝牙移动通行证预约梯厅，访客管理、闸机与电梯调度以同一 API 打通。实时人流分析、大堂拥堵预测与非工作时段能耗调度，让垂直交通成为智慧办公的核心公用设施。",
    features: [
      "QR / BLE Pass",
      "Unified Access API",
      "Occupancy Analytics",
      "Congestion Prediction",
      "Off-Hours Scheduling",
      "Grade-A Ready",
    ],
  },
  {
    id: "office-energy-01",
    category: "office",
    style: "energy",
    titleEn: "Net-Zero Office Campus",
    titleZh: "近零能耗办公园区",
    en: "In this net-zero office campus every gearless elevator runs on regenerative drives feeding energy back to the rooftop-PV micro-grid. Sleep-mode lighting, standby fan cut-off and machine-room-less shafts trim over 380 MWh per year across 42 cars — the equivalent of powering 130 households.",
    zh: "近零能耗办公园区内所有无齿轮电梯均采用能量回馈驱动，将制动能量回送屋顶光伏微网。休眠照明、待机风机切断与无机房井道设计，全场 42 台电梯年节能超 380 MWh，相当于 130 户家庭一年用电。",
    features: [
      "Net-Zero Ready",
      "PV Micro-Grid Feed",
      "Regenerative Drive",
      "MRL Shaft",
      "380 MWh/Year Saved",
      "Sleep Mode LED",
    ],
  },
  {
    id: "industrial-technical-01",
    category: "industrial",
    style: "technical",
    titleEn: "Advanced Manufacturing Plant",
    titleZh: "先进制造工厂",
    en: "A high-tech factory uses 5,000 kg heavy-duty freight elevators with 2.6 × 3.2 m platforms, VVVF drives and dual guide-rail structures for pallet and forklift transfers. IP54 controllers, oil-resistant flooring and interlocked loading-dock doors handle 24/7 three-shift production without downtime.",
    zh: "高科技工厂采用 5000 kg 重载货梯，轿厢平台 2.6×3.2 米，配 VVVF 变频驱动与双导轨结构，可承载托盘及叉车。IP54 控制柜、耐油地面与联锁装卸门，支持 24 小时三班倒不间断生产。",
    features: [
      "5000 kg Heavy Duty",
      "2.6×3.2 m Platform",
      "VVVF Drive",
      "IP54 Controller",
      "Oil-Resistant Floor",
      "Forklift Ready",
    ],
  },
  {
    id: "observation-premium-01",
    category: "observation",
    style: "premium",
    titleEn: "Skyline Observation Tower",
    titleZh: "城市天际观光塔",
    en: "Rising 468 metres, the twin panoramic elevators travel at 8.0 m/s inside curved laminated-glass shafts, giving guests an uninterrupted view of the city skyline. Star-lit ceilings, fibre-optic cove lighting and a synchronised ambient soundtrack turn every 60-second ascent into a signature attraction.",
    zh: "在 468 米高塔中，双轿厢观光电梯以 8.0 m/s 穿行于曲面夹胶玻璃井道，将都市天际线尽收眼底。星光顶棚、光纤灯带与同步环境音乐，把 60 秒的上行体验塑造成一场标志性的城市秀。",
    features: [
      "8.0 m/s Panoramic",
      "Curved Glass Shaft",
      "Star Ceiling",
      "Fibre Cove Light",
      "Synced Soundtrack",
      "60s Signature Ride",
    ],
  },
  {
    id: "observation-technical-01",
    category: "observation",
    style: "technical",
    titleEn: "High-Speed Observation Elevator",
    titleZh: "超高速观光电梯",
    en: "Engineered for a 340 m observation deck, the elevator reaches 10.0 m/s with active roller guides that suppress lateral vibration to below 15 mgal. Aerodynamic cabin fairings, ear-comfort pressurisation and progressive braking hold acceleration below 1.2 m/s² for a smooth ascent even in high winds.",
    zh: "为 340 米观光层量身打造，运行速度达 10.0 m/s，主动滚轮导靴将水平振动控制在 15 mgal 以下。空气动力学导流轿厢、耳压平衡系统与渐进式制动，将加速度控制在 1.2 m/s² 以内，即使强风工况亦保持平稳。",
    features: [
      "10.0 m/s Ultra-High",
      "Active Roller Guide",
      "<15 mgal Vibration",
      "Ear-Comfort Pressure",
      "Aero Cabin",
      "Wind-Stable Ride",
    ],
  },
  {
    id: "freight-safety-01",
    category: "freight",
    style: "safety",
    titleEn: "Logistics Warehouse Freight Lift",
    titleZh: "物流仓储货梯",
    en: "The distribution centre relies on 3,000 kg class-B freight lifts with reinforced steel-plate flooring, front-and-rear through-doors for pallet drive-through and heavy-duty guide rails for daily 400-cycle operation. Overload sensing, door-force limiters and lock-out isolation protect operators through every shift.",
    zh: "配送中心配置 3000 kg B 级货梯，采用加厚钢板地面、贯通式前后开门支持托盘直进直出，重型导轨承受日均 400 次循环。超载检测、关门防夹与检修锁止隔离，全班次护航作业人员安全。",
    features: [
      "3000 kg Class-B",
      "Through-Door Cabin",
      "400 Cycles/Day",
      "Overload Sensing",
      "Door-Force Limiter",
      "Reinforced Floor",
    ],
  },
  {
    id: "villa-premium-01",
    category: "villa",
    style: "premium",
    titleEn: "Bespoke Villa Home Elevator",
    titleZh: "定制别墅家用电梯",
    en: "A bespoke home elevator serves this three-storey private villa with a 630 kg screw-drive machine, silent belt guides and a fabric-inlay cabin sized to the owner's spec. Battery-backed auto-rescue, fingerprint and Face-ID access and a phone-app call button turn the lift into a graceful piece of interior architecture.",
    zh: "为三层私家别墅量身打造家用电梯，采用 630 kg 螺杆式主机、静音皮带导轨，轿厢按业主尺寸订制布艺内饰。蓄电池自动救援、指纹与人脸权限、手机 APP 呼梯，让电梯成为室内空间中优雅的一笔。",
    features: [
      "Bespoke Cabin",
      "Screw-Drive Machine",
      "Face-ID Access",
      "Battery Auto-Rescue",
      "App Call Button",
      "Silent Belt Guide",
    ],
  },
  {
    id: "residential-smart-01",
    category: "residential",
    style: "smart",
    titleEn: "IoT Smart Community",
    titleZh: "物联网智慧社区",
    en: "Residents call the elevator from a mobile app or smart-doorbell, while facial-recognition access authorises floor selection automatically. A cloud fleet-management platform aggregates 24/7 telemetry from every car in the community, enabling remote diagnosis and pushing maintenance alerts before residents notice a fault.",
    zh: "居民通过 APP 或智能门铃即可呼梯，人脸识别自动授权目标楼层。云端机群管理平台聚合全社区电梯 7×24 小时运行数据，实现远程诊断，故障告警先于业主察觉即被推送。",
    features: [
      "App / Doorbell Call",
      "Face Recognition",
      "Cloud Fleet Platform",
      "Remote Diagnosis",
      "Predictive Alert",
      "24/7 Telemetry",
    ],
  },
  {
    id: "airport-safety-01",
    category: "airport",
    style: "safety",
    titleEn: "Airside Cargo Terminal",
    titleZh: "机场货运航站楼",
    en: "The airside cargo terminal deploys ULD-sized freight elevators rated 5,000 kg with reinforced landing sills, EN 81-72 firefighter service and dual redundant brakes. Blast-resistant control panels, security-scanned lobbies and 100% UPS coverage safeguard every cargo run against operational and security incidents.",
    zh: "机场货运航站楼配置 5000 kg 集装板货梯，加固厅门坎、EN 81-72 消防梯规范与双制动冗余。防爆控制面板、安检大厅与 100% UPS 覆盖，全面保障每一次货运运行的运营与安全底线。",
    features: [
      "5000 kg ULD Lift",
      "EN 81-72 Firefighter",
      "Dual Redundant Brake",
      "Blast-Resistant Panel",
      "100% UPS Backup",
      "Reinforced Sill",
    ],
  },
];
