/* ============================================================
   个人作品集 · 数据文件（唯一内容来源）
   ------------------------------------------------------------
   改这里就能改网页：增删 section / block / 卡片，改数字、
   图注、链接、联系邮箱，都不用动 index.html / app.js / styles.css。
   字段说明与常见改法见上一级目录 README.md「怎么改」。
   ============================================================ */
window.PORTFOLIO = {
  "meta": {
    "title": "李瑞熙个人作品集",
    "description": "李瑞熙个人作品集：AI 研究工具与 SOP、B 站账号运营、百威 EHS 实习、政策研究与竞赛。"
  },

  "person": {
    "name": "李瑞熙",
    "latin": "LI Ruixi",
    "role": "社会政策研究 · 研究工具",
    "email": "njaulrx@163.com"
  },

  "nav": [
    {"id": "top", "label": "首页"},
    {"id": "tools", "label": "01 工具链"},
    {"id": "account", "label": "02 账号运营"},
    {"id": "internship", "label": "03 百威实习"},
    {"id": "research", "label": "04 竞赛与研究"},
    {"id": "about", "label": "个人简介"}
  ],

  "hero": {
    "kicker": "PORTFOLIO · 2026",
    "headline": ["李瑞熙个人作品集"],
    "lead": "香港理工大学社会政策与社会发展硕士（2027 届）。",
    "meta": ["行政管理学士 · 南京农业大学"],
    "toc": [
      {"id": "tools", "num": "01", "label": "工具链"},
      {"id": "account", "num": "02", "label": "账号运营"},
      {"id": "internship", "num": "03", "label": "百威实习"},
      {"id": "research", "num": "04", "label": "竞赛与研究"},
      {"id": "about", "num": "05", "label": "个人简介"}
    ]
  },

  "sections": [
    {
      "id": "tools",
      "num": "01",
      "kicker": "AI TOOLCHAIN",
      "title": "工具链",
      "lead": "论文写作、文献周报、科研绘图这三套流程都已写成文档：一个 SOP 总库与两个可分发 skill，并用于本人的课程论文，在香港理工大学的硕士项目中获得广泛认可。",
      "blocks": [
        {
          "type": "stats",
          "items": [
            {"n": "12", "label": "SOP 分组"},
            {"n": "146", "label": "份 Markdown 文档"},
            {"n": "16", "unit": "万字", "label": "流程正文（约）"},
            {"n": "2", "label": "个可分发 skill"}
          ]
        },
        {
          "type": "cards",
          "cols": 2,
          "items": [
            {
              "tag": "PROJECT-060",
              "title": "SOP 总库",
              "meta": "2026-11 起 · 12 组 · 146 份文档",
              "bullets": [
                "12 个分组共 146 份 Markdown 文档，覆盖论文写作、SCI 投稿、科研绘图制表、SIA 图表等流程。",
                "每份按触发条件、步骤、判据与产物写，照单即可执行。",
                "配脚本与模板；新增内容后重排编号并跑一遍架构体检。"
              ],
              "tags": ["SOP", "规范", "文档工程"]
            },
            {
              "tag": "PROJECT-065",
              "title": "文献周报 skill",
              "meta": "2026-12 · 可分发 skill",
              "bullets": [
                "把一周内某个方向的文献检索、精读与综述整理成一份周报。",
                "含周报模板与三个只用标准库的 Python 脚本，解压后按《部署说明》即可使用。"
              ],
              "tags": ["SKILL.md", "Python", "可分发"]
            },
            {
              "tag": "PROJECT-067",
              "title": "科研绘图 skill",
              "meta": "2026-12 · 可分发 skill",
              "bullets": [
                "按论文的论证点找出必出的图与表，从模板生成结构图、数据图与三线表。",
                "含 34 类图与 14 类表模板，生成后按清单逐项自检，再配图注表注。"
              ],
              "tags": ["科研绘图", "模板库", "自检"]
            },
            {
              "tag": "APPLIED · 2026",
              "title": "用这套流程写出来的论文",
              "meta": "硕士课程论文与报告",
              "bullets": [
                "APSS502《2026 公营医疗收费改革是否把公共资源导向最有需要的人？》10 页",
                "APSS5201《「双减」有没有减轻低收入家庭的教育负担？》9 页",
                "APSS5206《钓鱼台片区更新社会影响评估》7 页；3 轮德尔菲、8 位专家、32 个影响项、16 位居民访谈"
              ],
              "tags": ["论文", "SIA", "德尔菲"]
            }
          ]
        },
        {
          "type": "gallery",
          "cols": 2,
          "uniform": "3/2",
          "items": [
            {
              "src": "assets/figures/fig-struct-01.png",
              "alt": "科研绘图 skill 输出的结构图模板第 1 页",
              "caption": "结构图模板（科研绘图 skill 输出）"
            },
            {
              "src": "assets/figures/fig-D1-zh.png",
              "alt": "科研绘图 skill 输出的数据图 D1：服务使用率",
              "caption": "数据图 D1：服务使用率（科研绘图 skill 输出）"
            },
            {
              "src": "assets/figures/fig-D8-zh.png",
              "alt": "科研绘图 skill 输出的数据图 D8",
              "caption": "数据图 D8（科研绘图 skill 输出）"
            },
            {
              "src": "assets/figures/sia-impact-tree.png",
              "alt": "SIA 影响树",
              "caption": "SIA 影响树（SOP 总库脚本输出）"
            },
            {
              "src": "assets/figures/sia-diachronic.png",
              "alt": "SIA 历时比较图",
              "caption": "SIA 历时研究设计图（SOP 总库）"
            },
            {
              "src": "assets/skills/weekly-sample.png",
              "alt": "文献周报 skill 输出的周报样例",
              "caption": "周报样例 2026 第 49 周（文献周报 skill 输出）"
            }
          ]
        },
        {
          "type": "subhead",
          "text": "论文与报告"
        },
        {
          "type": "gallery",
          "cols": 3,
          "items": [
            {
              "src": "assets/docs/apss502.png",
              "alt": "APSS502 论文第 2 页",
              "caption": "APSS502 · 医疗收费改革与分配（第 2 页）"
            },
            {
              "src": "assets/docs/apss5201.png",
              "alt": "APSS5201 论文第 2 页",
              "caption": "APSS5201 · 双减与低收入家庭（第 2 页）"
            },
            {
              "src": "assets/docs/sia.png",
              "alt": "APSS5206 SIA 报告第 1 页",
              "caption": "APSS5206 · 钓鱼台社会影响评估（第 1 页）"
            }
          ]
        },
        {
          "type": "note",
          "text": "APSS502 与 APSS5201 的 AI 使用声明写明：自建写作工具只用于选题、收集与整理事实、复现检验、语言与论证检查；选题、证据解读与论证由作者负责。APSS502 的 Table 1 覆盖 112 个单元格（8 专科 × 7 集群 × 2 时期）；APSS5201 的样本为 8,795 名儿童、8,547 条回归记录。"
        }
      ]
    },

    {
      "id": "account",
      "num": "02",
      "kicker": "CHANNEL",
      "title": "账号运营",
      "lead": "B 站账号 2022 年至 2026 年持续更新，选题、脚本、剪辑、发布均由本人完成。播放与互动最高的一支是 BV1Um4y1b7dg，17.0 万播放、2,726 赞。",
      "blocks": [
        {
          "type": "stats",
          "items": [
            {"n": "24.2", "unit": "万", "label": "累计播放"},
            {"n": "4,540", "label": "获赞"},
            {"n": "101", "label": "投稿（视频 58 · 图文 43）"},
            {"n": "187", "label": "粉丝"}
          ]
        },
        {
          "type": "cards",
          "cols": 2,
          "items": [
            {
              "tag": "Bilibili · 2022–2026",
              "title": "高丶育丿良_Official",
              "meta": "Lv6 · 视频 58 支 / 图文 43 篇 · 一人完成",
              "bullets": [
                "选题、脚本、剪辑、发布均由本人完成（CapCut）。",
                "四年累计播放 24.2 万，获赞 4,540，粉丝 187。"
              ],
              "tags": ["内容运营", "B站", "剪辑"]
            },
            {
              "tag": "BV1Um4y1b7dg · 账号最高",
              "title": "【Hooked On You/心醉魂迷】终于通过兔妈good ending没有被斩首",
              "meta": "2023-05-16 发布 · 01:15",
              "bullets": [
                "播放 17.0 万、点赞 2,726、收藏 2,357、评论 83、分享 91、投币 82、弹幕 23。",
                "账号播放量与互动最高的一支视频。"
              ],
              "tags": ["最高播放", "17.0 万", "2,726 赞"]
            }
          ]
        },
        {
          "type": "gallery",
          "cols": 2,
          "uniform": "16/10",
          "items": [
            {
              "src": "assets/bili/video-top-bv1um.png",
              "alt": "BV1Um4y1b7dg 视频页标题栏",
              "caption": "BV1Um4y1b7dg 视频页 · 17 万播放、23 弹幕、2023-05-16 发布",
              "wide": true
            },
            {
              "src": "assets/bili/video-top-bv1fc.png",
              "alt": "BV1fC4y1v7YM 视频页标题栏",
              "caption": "BV1fC4y1v7YM 视频页 · 1.9 万播放、2024-01-01 发布",
              "wide": true
            },
            {
              "src": "assets/bili/BV1Um4y1b7dg.jpg",
              "alt": "视频封面：Hooked On You 兔妈 good ending",
              "caption": "BV1Um4y1b7dg · 17.0 万播放 · 2,726 赞 · 2,357 收藏"
            },
            {
              "src": "assets/bili/BV1fC4y1v7YM.jpg",
              "alt": "视频封面：老牛魔元旦 PK 漫画姐",
              "caption": "BV1fC4y1v7YM · 1.9 万播放 · 46:01"
            },
            {
              "src": "assets/bili/BV1jm4y1G77r.jpg",
              "alt": "视频封面：胡车儿偷典韦双戟珍贵影像",
              "caption": "BV1jm4y1G77r · 2,776 播放"
            },
            {
              "src": "assets/bili/BV1na4y187Fp.jpg",
              "alt": "视频封面：一口气看完《我喜欢你》",
              "caption": "BV1na4y187Fp · 172 播放"
            }
          ]
        }
      ]
    },

    {
      "id": "internship",
      "num": "03",
      "kicker": "INDUSTRY",
      "title": "百威实习",
      "lead": "2026 年 2 月至 5 月，百威（武汉）啤酒有限公司供应链总部 HSS 实习生，工作包括作业许可审计、现场检查、隐患上报、应急演练与安全培训材料。",
      "blocks": [
        {
          "type": "stats",
          "items": [
            {"n": "32", "unit": "份", "label": "作业许可证审计"},
            {"n": "21", "unit": "次", "label": "关键安全设备专项检查 · 合格率 100%"},
            {"n": "23", "unit": "处", "label": "上报隐患 · 闭环整改 20 项"},
            {"n": "8", "unit": "份", "label": "修订 SOP 与 OPL"}
          ]
        },
        {
          "type": "cards",
          "cols": 2,
          "items": [
            {
              "tag": "COMPLIANCE",
              "title": "体系合规管控",
              "meta": "许可证、专项检查、风险评估",
              "bullets": [
                "作业许可证审计 32 份；关键安全设备专项检查 21 次，验证合格率 100%。",
                "参与作业前 SAFE 风险评估 64 次；每日安全答题 78 次，通过率 91%。"
              ]
            },
            {
              "tag": "HAZARD",
              "title": "隐患排查治理",
              "meta": "隐患闭环、承包商、应急演练",
              "bullets": [
                "上报各类安全隐患 23 处，跟进闭环整改 20 项；承包商现场检查 7 次。",
                "参与氨泄漏、有限空间等应急演练的筹备与现场执行；跟进员工安全建议整改 6 项。"
              ]
            },
            {
              "tag": "CULTURE",
              "title": "安全文化宣贯",
              "meta": "培训材料、现场观察、主题活动",
              "bullets": [
                "上传安全知识库材料 9 份，覆盖高风险作业、应急急救、交通运输等场景。",
                "现场安全观察 27 次；参与班前安全分享、世界安全周主题活动与第三方人员入场安全培训。"
              ]
            },
            {
              "tag": "PROCESS",
              "title": "流程优化支持",
              "meta": "改进项目、SOP 与 OPL",
              "bullets": [
                "跟进 7 项安全改进项目：高空作业防护、罐体联锁管控、物流人车分流等。",
                "修订 LOTO 管理、设备操作等标准化 SOP 与 OPL 共 8 份，整理安全改造案例。"
              ]
            }
          ]
        },
        {
          "type": "subhead",
          "text": "世界安全周海报"
        },
        {
          "type": "gallery",
          "cols": 2,
          "uniform": "2/3",
          "items": [
            {
              "src": "assets/abinbev/poster-1.jpg",
              "alt": "世界安全周海报 中文竖版",
              "caption": "中文竖版"
            },
            {
              "src": "assets/abinbev/poster-3.jpg",
              "alt": "世界安全周海报 英文竖版",
              "caption": "英文竖版"
            }
          ]
        },
        {
          "type": "gallery",
          "cols": 2,
          "items": [
            {
              "src": "assets/abinbev/poster-widescreen.jpg",
              "alt": "世界安全周海报 16:9 横版",
              "caption": "16:9 横版"
            },
            {
              "src": "assets/abinbev/poster-wallpaper.png",
              "alt": "世界安全周海报 桌面壁纸",
              "caption": "桌面壁纸"
            }
          ]
        }
      ]
    },

    {
      "id": "research",
      "num": "04",
      "kicker": "RESEARCH & COMPETITION",
      "title": "竞赛与研究",
      "lead": "本科至硕士阶段的政策研究与竞赛，包括政策案例写作、SRT 课题、企业竞争模拟大赛与社区规划师工作营。",
      "blocks": [
        {
          "type": "cards",
          "cols": 2,
          "items": [
            {
              "tag": "案例分析 · 清华「翔宇杯」",
              "title": "政令迷津，创新定界",
              "meta": "高模糊高冲突政策 · 南京市大桥社区地力提升项目",
              "bullets": [
                "360 亩存量建设用地纳入地力提升项目，其中 71.85 亩被建筑垃圾回填；5 万方渣土，土票由 60 元/车涨至 120 元/车，牟利 28 万元。",
                "用 Matland（1995）模糊—冲突模型分析权责配置与监管缺位。",
                "处置结果：街道引入园艺公司边生产边修复，2025 年 7 月完成首批修复。"
              ],
              "tags": ["政策执行", "案例研究"]
            },
            {
              "tag": "案例分析 · 香芋杯",
              "title": "从「技术赋能」到「治理共生」",
              "meta": "南京市排污登记 AI 智能审核系统",
              "bullets": [
                "覆盖 1.2 万家企业，日处理峰值 1000+；单份审核由 15 分钟缩短至 30 秒（30 倍）。",
                "机制：分轨制部署（敏感数据本地 DeepSeek、非敏感数据走云端）、AI 初筛加人工复核。",
                "访谈政府、技术、企业等 5 类主体，分析人机协同的治理机制。"
              ],
              "tags": ["AI 政务", "人机协同"]
            },
            {
              "tag": "SRT · 2024–2025",
              "title": "秸秆禁烧的利益主体及其成本收益分析",
              "meta": "南京 / 盐城 / 石家庄 · 访谈 + 问卷",
              "bullets": [
                "成本收益模型显示农户侧净收益为负，是执行断点：打捆运输约 200 元/亩，售秸 50–80 元/亩。",
                "《中国环境报》署名文章《秸秆处理何以实现双赢？》；省级立项、优秀结项。"
              ],
              "tags": ["成本收益", "田野调研"]
            },
            {
              "tag": "全国企业竞争模拟大赛 · 2025",
              "title": "市场与定价负责人",
              "meta": "4 类产品 × 4 个市场 · 7+1 期 · 全国三等奖",
              "bullets": [
                "用影刀 RPA 抓取 iBizSim 各期报表，搭建需求预测与定价测算模型。",
                "对手大幅降价时，按价格弹性在积压市场差异化降价，2 期内去库存、现金流回正。"
              ],
              "tags": ["RPA", "定价", "团队决策"]
            },
            {
              "tag": "大学生社区规划师工作营 · 2024",
              "title": "多元治理 · 秦淮更新",
              "meta": "南京钓鱼台 · 问卷设计 + 逐户访谈",
              "bullets": [
                "梳理居民、政府、更新公司、市场主体 4 类利益方；4 次线下访谈、40 份录音。",
                "诊断出「产权安全性弱 → 改造意愿低」，参与提出房票安置、申请式改造等方案。"
              ],
              "tags": ["城市更新", "利益相关者"]
            }
          ]
        },
        {
          "type": "gallery",
          "cols": 3,
          "uniform": "5/7",
          "items": [
            {
              "src": "assets/docs/tsinghua-fig2.png",
              "alt": "清华翔宇杯案例分析：政策模糊性的制度性危害分析图",
              "caption": "清华翔宇杯 · 图 2 政策模糊性的制度性危害"
            },
            {
              "src": "assets/docs/xiangyu-fig1.png",
              "alt": "香芋杯案例分析：理论分析框架图",
              "caption": "香芋杯 · 图 1 理论分析框架"
            },
            {
              "src": "assets/docs/xiangyu-fig3.png",
              "alt": "香芋杯案例分析：责任划分、价值对齐、能力重塑三层治理共生体系图",
              "caption": "香芋杯 · 图 3 三层治理共生体系"
            },
            {
              "src": "assets/docs/xiangyu-fig4.png",
              "alt": "香芋杯案例分析：排污登记 AI 智能审核系统简化流程图",
              "caption": "香芋杯 · 图 4 审核系统简化流程图"
            },
            {
              "src": "assets/docs/srt-fig1.png",
              "alt": "SRT 总结报告：技术路线图",
              "caption": "SRT · 图 1 技术路线图"
            },
            {
              "src": "assets/docs/srt-fig3.png",
              "alt": "SRT 总结报告：协同治理路径图",
              "caption": "SRT · 图 3 协同治理路径"
            },
            {
              "src": "assets/docs/srt-fig5.png",
              "alt": "SRT 总结报告：各主体关系图",
              "caption": "SRT · 图 5 各主体关系图"
            },
            {
              "src": "assets/docs/srt-fig6.png",
              "alt": "SRT 总结报告：价值冲突关系矩阵图",
              "caption": "SRT · 图 6 价值冲突关系矩阵"
            },
            {
              "src": "assets/docs/srt-fig7.png",
              "alt": "SRT 总结报告：价值冲突网络图",
              "caption": "SRT · 图 7 价值冲突网络"
            }
          ]
        }
      ]
    }
  ],

  "about": {
    "kicker": "PROFILE",
    "title": "个人简介",
    "text": "香港理工大学社会政策与社会发展硕士（2026.09–2027.06），南京农业大学行政管理学士（2022–2026），GPA 87.53/100，排名 14/33。2026 年 2 月至 5 月在百威（武汉）啤酒有限公司供应链总部任 HSS 实习生，2025 年 10 月至 2026 年 1 月在河北皓鑫工程项目管理有限公司任工程项目助理实习生。",
    "education": [
      {"school": "香港理工大学", "degree": "社会政策与社会发展 · 硕士（MA）", "time": "2026.09 – 2027.06", "extra": "社会政策分析、社会发展与治理、社会研究方法"},
      {"school": "南京农业大学", "degree": "行政管理 · 管理学学士", "time": "2022.09 – 2026.06", "extra": "GPA 87.53 / 100 · 排名 14 / 33"}
    ],
    "experience": [
      {"org": "百威（武汉）啤酒有限公司", "role": "供应链总部 HSS 实习生", "time": "2026.02 – 2026.05"},
      {"org": "河北皓鑫工程项目管理有限公司", "role": "工程项目助理实习生", "time": "2025.10 – 2026.01"},
      {"org": "大气污染防治办公室", "role": "实习生", "time": "2023.07 – 2023.08"}
    ],
    "skills": [
      {"k": "数据", "v": "Python（Lasso / 随机森林 / 决策树 / Tobit，3.4 万+ 家庭样本）、SPSS、Stata"},
      {"k": "构建", "v": "WorkBuddy / Claude Code skill 与 SOP 制作、Python 自动化、影刀 RPA、HTML 原型"},
      {"k": "办公", "v": "Word、Excel、PowerPoint"},
      {"k": "语言", "v": "普通话（母语）、英语（雅思 6.5 · CET-6 516）、粤语（初级）"},
      {"k": "其他", "v": "C1 机动车驾驶证（3 年）"}
    ],
    "awards": [
      "2025 全国企业竞争模拟大赛 三等奖",
      "2024 全国大学生数字媒体科技作品及创意竞赛 江苏省三等奖",
      "SRT 省级立项 · 优秀结项",
      "2022–2023 学年 先锋团支部"
    ],
    "contact": [
      {"k": "Email", "v": "njaulrx@163.com", "href": "mailto:njaulrx@163.com"},
      {"k": "Bilibili", "v": "space.bilibili.com/162766263", "href": "https://space.bilibili.com/162766263"}
    ]
  },

  "footer": "© 2026 李瑞熙 · 个人作品集"
};
