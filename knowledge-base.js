// 中医经方辨证系统 - 知识库
// 基于倪海厦伤寒论和金匮要略

const KnowledgeBase = {
    // 六经辨证体系
    sixChannels: {
        // 太阳病 - 表证
        taiyang: {
            name: "太阳病",
            description: "病在表，体表最外层防御系统",
            primarySymptoms: ["脉浮", "头项强痛", "恶寒", "发热", "汗出或不汗出"],
            sixQiqinRule: "顺时针为正气，逆时针为病气",
            formulas: {
                // 太阳中风 - 桂枝汤证
                guizhi_zhongfeng: {
                    name: "桂枝汤",
                    pattern: "太阳中风",
                    symptoms: ["发热", "汗出", "恶风", "脉浮缓", "头痛"],
                    tongue: "淡红舌薄白苔",
                    questions: [
                        "是否有汗？（有汗为桂枝汤证）",
                        "是否恶风怕吹？",
                        "鼻鸣干呕吗？",
                        "胃口如何？"
                    ],
                    ingredients: "桂枝9g 白芍9g 炙甘草6g 生姜9g 大枣12枚",
                    indications: "调和阴阳，解肌发表",
                    note: "喝完喝稀粥助药力，微汗为宜"
                },

                // 太阳伤寒 - 麻黄汤证
                mahuang_shanghan: {
                    name: "麻黄汤",
                    pattern: "太阳伤寒",
                    symptoms: ["恶寒发热", "无汗", "身痛", "脉浮紧", "呕逆"],
                    tongue: "淡白苔",
                    questions: [
                        "是否有汗？（无汗为麻黄汤证）",
                        "身体是否疼痛？",
                        "脉是否紧？"
                    ],
                    ingredients: "麻黄9g 桂枝6g 杏仁6g 炙甘草3g",
                    indications: "发汗解表，宣肺平喘",
                    note: "先煮麻黄去上沫"
                },

                // 项背强几几 - 桂枝加葛根汤
                guizhi_jia_gegen: {
                    name: "桂枝加葛根汤",
                    pattern: "太阳病项背强几几",
                    symptoms: ["项背强几几", "汗出", "恶风", "脉浮缓"],
                    tongue: "淡红苔薄白",
                    questions: [
                        "后项背是否僵硬强直？",
                        "是否有汗？",
                        "是否怕风？"
                    ],
                    ingredients: "桂枝9g 白芍9g 生姜9g 炙甘草6g 大枣12枚 葛根12g",
                    indications: "解肌舒筋，升提津液",
                    note: "葛根剂量需大于桂枝"
                },

                // 大青龙汤 - 表寒里热
                daqinglong: {
                    name: "大青龙汤",
                    pattern: "太阳伤寒+里热",
                    symptoms: ["恶寒发热", "无汗", "身痛", "烦躁", "脉浮紧", "口渴"],
                    tongue: "黄苔",
                    questions: [
                        "是否无汗高热？",
                        "是否烦躁不安？",
                        "是否口渴想喝冷水？",
                        "是否咳嗽气喘？"
                    ],
                    ingredients: "麻黄18g 桂枝6g 炙甘草6g 杏仁6g 生姜9g 大枣12枚 石膏30g",
                    indications: "发汗解表，清热除烦",
                    note: "里热盛用石膏，麻黄重用"
                },

                // 小青龙汤 - 表寒里水
                xiaoqinglong: {
                    name: "小青龙汤",
                    pattern: "太阳伤寒+寒饮",
                    symptoms: ["恶寒发热", "无汗", "咳嗽", "痰清稀", "气喘", "脉浮紧"],
                    tongue: "白滑苔",
                    questions: [
                        "是否咳嗽痰多？",
                        "痰是否清稀如泡沫？",
                        "是否气喘？",
                        "是否喉咙有水气声？"
                    ],
                    ingredients: "麻黄9g 白芍9g 干姜9g 桂枝9g 细辛6g 半夏9g 五味子6g 炙甘草6g",
                    indications: "发汗解表，温化寒饮",
                    note: "干姜温胃，细辛温化寒饮"
                }
            }
        },

        // 阳明病 - 里热实证
        yangming: {
            name: "阳明病",
            description: "病在里，热盛于内，但热不寒",
            primarySymptoms: ["但热不寒", "口渴", "脉洪大", "便秘或腹泻"],
            formulas: {
                // 白虎汤 - 阳明经热
                baihu: {
                    name: "白虎汤",
                    pattern: "阳明经热",
                    symptoms: ["高热", "大汗", "大渴", "脉洪大", "不怕冷"],
                    tongue: "舌红苔黄燥",
                    questions: [
                        "是否高热不怕冷？",
                        "是否大汗出？",
                        "是否大渴想喝冷水？",
                        "脉是否洪大有力？"
                    ],
                    ingredients: "石膏30g 知母18g 炙甘草6g 粳米12g",
                    indications: "清热生津，除烦止渴",
                    note: "阳明经病只在气分"
                },

                // 承气汤系列 - 阳明腑实
                chengqi: {
                    name: "大承气汤",
                    pattern: "阳明腑实",
                    symptoms: ["便秘", "腹痛拒按", "潮热", "谵语", "脉沉实"],
                    tongue: "舌红苔黄厚燥",
                    questions: [
                        "大便几天没解？",
                        "是否腹痛拒按？",
                        "放屁是否很臭？",
                        "是否潮热（下午发热）？",
                        "是否谵语（说胡话）？"
                    ],
                    ingredients: "大黄12g 厚朴24g 枳实12g 芒硝9g",
                    indications: "峻下热结，荡涤肠胃",
                    note: "小承气汤和调胃承气汤根据症状轻重选择"
                },

                // 葛根芩连汤 - 阳明经热利
                gegen_qinlian: {
                    name: "葛根黄芩黄连汤",
                    pattern: "阳明经热下利",
                    symptoms: ["发热", "腹泻", "口渴", "脉急促"],
                    tongue: "舌红苔黄",
                    questions: [
                        "是否有发热？",
                        "是否腹泻？",
                        "大便是否臭秽？",
                        "是否口渴？"
                    ],
                    ingredients: "葛根24g 黄芩9g 黄连9g 炙甘草6g",
                    indications: "解表清里，止利",
                    note: "协热下利用此方"
                },

                // 吴茱萸汤 - 阳明寒证
                wuzhuyu: {
                    name: "吴茱萸汤",
                    pattern: "阳明寒证",
                    symptoms: ["干呕吐涎沫", "头痛", "畏寒", "脉沉"],
                    tongue: "淡白苔",
                    questions: [
                        "是否干呕吐涎沫？",
                        "是否头顶痛？",
                        "是否畏寒喜温？"
                    ],
                    ingredients: "吴茱萸9g 人参9g 生姜18g 大枣12枚",
                    indications: "温中补虚，降逆止呕",
                    note: "用于胃虚寒导致的呕吐头痛"
                }
            }
        },

        // 少阳病 - 半表半里
        shaoyang: {
            name: "少阳病",
            description: "病在表里之间，往来寒热",
            primarySymptoms: ["往来寒热", "胸胁苦满", "心烦喜呕", "默默不欲饮食"],
            formulas: {
                // 小柴胡汤 - 少阳主方
                xiaochaihu: {
                    name: "小柴胡汤",
                    pattern: "少阳病",
                    symptoms: ["往来寒热", "胸胁苦满", "心烦喜呕", "默默不欲饮食", "口苦咽干"],
                    tongue: "淡红苔薄白",
                    questions: [
                        "是否忽冷忽热？",
                        "是否胸胁胀满不适？",
                        "是否想吐？",
                        "是否没有胃口？",
                        "是否口苦？",
                        "是否心烦？"
                    ],
                    ingredients: "柴胡24g 黄芩9g 人参9g 半夏9g 炙甘草6g 生姜9g 大枣12枚",
                    indications: "和解少阳，扶正祛邪",
                    note: "少阳为枢机所在"
                },

                // 大柴胡汤 - 少阳阳明合病
                dachaihu: {
                    name: "大柴胡汤",
                    pattern: "少阳阳明合病",
                    symptoms: ["往来寒热", "胸胁苦满", "便秘", "呕吐", "心下急"],
                    tongue: "舌红苔黄",
                    questions: [
                        "是否忽冷忽热？",
                        "是否便秘？",
                        "是否心下硬满紧迫？",
                        "是否呕吐？"
                    ],
                    ingredients: "柴胡24g 黄芩9g 白芍9g 半夏9g 生姜15g 枳实12g 大枣12枚 大黄6g",
                    indications: "和解少阳，通下里实",
                    note: "兼有阳明腑实"
                },

                // 柴胡桂枝汤 - 太阳少阳合病
                chaihu_guizhi: {
                    name: "柴胡桂枝汤",
                    pattern: "太阳少阳合病",
                    symptoms: ["发热微恶寒", "四肢关节烦痛", "微呕", "胸胁苦满"],
                    tongue: "淡红苔薄白",
                    questions: [
                        "是否有轻微发热恶寒？",
                        "是否四肢酸痛？",
                        "是否胸胁苦满？",
                        "是否微呕？"
                    ],
                    ingredients: "柴胡12g 黄芩6g 人参6g 半夏6g 桂枝6g 白芍6g 炙甘草4g 大枣6枚",
                    indications: "和解太少，兼调营卫",
                    note: "太少并病时用"
                }
            }
        },

        // 太阴病 - 里寒虚证
        taiyin: {
            name: "太阴病",
            description: "病在里，脾虚寒湿",
            primarySymptoms: ["腹满时痛", "呕吐", "腹泻", "食欲不振", "脉沉弱"],
            formulas: {
                // 理中汤 - 太阴主方
                lizhong: {
                    name: "理中汤",
                    pattern: "太阴病",
                    symptoms: ["腹满时痛", "呕吐", "腹泻", "食欲不振", "脉沉弱"],
                    tongue: "淡白苔白滑",
                    questions: [
                        "是否腹满喜温喜按？",
                        "是否呕吐清稀？",
                        "是否腹泻清谷？",
                        "是否胃口不好？",
                        "四肢是否冷？"
                    ],
                    ingredients: "人参9g 干姜9g 炙甘草9g 白术9g",
                    indications: "温中祛寒，健脾燥湿",
                    note: "太阴病脾虚寒湿"
                },

                // 小建中汤 - 虚劳里急
                xiaojianzhong: {
                    name: "小建中汤",
                    pattern: "里急虚劳",
                    symptoms: ["腹痛喜按", "心悸", "面色苍白", "虚烦", "手足烦热"],
                    tongue: "淡白苔",
                    questions: [
                        "是否腹痛喜按？",
                        "是否心悸？",
                        "是否面色苍白？",
                        "是否手脚烦热？"
                    ],
                    ingredients: "桂枝9g 白芍18g 生姜9g 炙甘草6g 大枣12枚 饴糖30g",
                    indications: "建中补虚，调和阴阳",
                    note: "重用白芍补静脉血"
                },

                // 桂枝加芍药汤 - 太阴腹满
                guizhi_jia_shaoyao: {
                    name: "桂枝加芍药汤",
                    pattern: "太阴腹满",
                    symptoms: ["腹满时痛", "时轻时重", "食欲不振"],
                    tongue: "淡白苔",
                    questions: [
                        "是否腹满时痛？",
                        "痛是否时轻时重？",
                        "是否胃口不好？"
                    ],
                    ingredients: "桂枝9g 白芍18g 炙甘草6g 生姜9g 大枣12枚",
                    indications: "调和营卫，缓急止痛",
                    note: "白芍重用缓急"
                }
            }
        },

        // 少阴病 - 心肾阳虚
        shaoyin: {
            name: "少阴病",
            description: "病入心肾，阳虚阴盛",
            primarySymptoms: ["但欲寐", "恶寒蜷卧", "手足厥冷", "脉微细", "下利清谷"],
            formulas: {
                // 四逆汤 - 少阴寒化
                sini: {
                    name: "四逆汤",
                    pattern: "少阴寒化",
                    symptoms: ["恶寒蜷卧", "四肢厥冷", "下利清谷", "脉微细", "但欲寐"],
                    tongue: "淡白苔水滑",
                    questions: [
                        "是否怕冷想睡觉？",
                        "四肢是否冰冷？",
                        "是否腹泻完谷？",
                        "脉是否极微？"
                    ],
                    ingredients: "附子9g 干姜9g 炙甘草12g",
                    indications: "回阳救逆，温肾壮火",
                    note: "生附子强心，干姜温中"
                },

                // 真武汤 - 阳虚水泛
                zhenwu: {
                    name: "真武汤",
                    pattern: "少阴阳虚水泛",
                    symptoms: ["心悸", "眩晕", "小便不利", "四肢沉重疼痛", "下利"],
                    tongue: "淡胖苔白滑",
                    questions: [
                        "是否心悸？",
                        "是否头晕目眩？",
                        "是否小便不利？",
                        "是否四肢沉重？",
                        "是否水肿？"
                    ],
                    ingredients: "茯苓9g 白芍9g 白术6g 生姜9g 附子9g",
                    indications: "温阳利水，健脾燥湿",
                    note: "附子温肾，白术茯苓利水"
                },

                // 麻黄附子细辛汤 - 太少两感
                mahuang_fuzi_xixin: {
                    name: "麻黄附子细辛汤",
                    pattern: "太少两感",
                    symptoms: ["发热恶寒", "但欲寐", "脉沉", "无汗"],
                    tongue: "淡白苔",
                    questions: [
                        "是否发热但不怕冷？",
                        "是否想睡精神差？",
                        "脉是否沉？",
                        "是否无汗？"
                    ],
                    ingredients: "麻黄6g 附子9g 细辛6g",
                    indications: "温经解表",
                    note: "太少两感，外寒内虚"
                },

                // 黄连阿胶汤 - 少阴热化
                huanglian_ejiao: {
                    name: "黄连阿胶汤",
                    pattern: "少阴热化",
                    symptoms: ["心烦不得卧", "口燥咽干", "舌尖红", "脉细数"],
                    tongue: "舌尖红少津",
                    questions: [
                        "是否心烦睡不着？",
                        "是否口干咽燥？",
                        "舌尖是否红？",
                        "是否五心烦热？"
                    ],
                    ingredients: "黄连12g 黄芩6g 白芍6g 阿胶9g 鸡子黄2枚",
                    indications: "滋阴降火，除烦安神",
                    note: "少阴热化，心肾不交"
                }
            }
        },

        // 厥阴病 - 寒热错杂
        jueyin: {
            name: "厥阴病",
            description: "病入肝经，寒热错杂，上热下寒",
            primarySymptoms: ["消渴", "气上撞心", "心中疼热", "饥而不欲食", "下利"],
            formulas: {
                // 乌梅丸 - 厥阴主方
                wumei: {
                    name: "乌梅丸",
                    pattern: "厥阴病",
                    symptoms: ["消渴", "气上撞心", "心中疼热", "饥不欲食", "腹痛", "呕吐", "下利"],
                    tongue: "舌红苔黄白相间",
                    questions: [
                        "是否口渴想喝水？",
                        "是否感觉气往上冲？",
                        "是否心口疼热？",
                        "是否饥饿但不想吃？",
                        "是否上吐下泻？"
                    ],
                    ingredients: "乌梅30g 细辛6g 干姜9g 黄连12g 当归6g 附子9g 蜀椒6g 桂枝9g 人参9g 黄柏6g",
                    indications: "温脏安蛔，寒热并调",
                    note: "厥阴为最后一关"
                },

                // 当归四逆汤 - 血虚寒厥
                danggui_sini: {
                    name: "当归四逆汤",
                    pattern: "血虚寒厥",
                    symptoms: ["手足厥寒", "脉细欲绝", "腹痛", "血虚"],
                    tongue: "淡白苔",
                    questions: [
                        "是否手脚冰冷？",
                        "脉是否极细？",
                        "是否面色苍白？",
                        "是否手足麻木？"
                    ],
                    ingredients: "当归12g 桂枝9g 白芍9g 细辛6g 炙甘草6g 通草6g 大枣25枚",
                    indications: "养血温经，散寒通脉",
                    note: "血虚寒厥用此方"
                },

                // 白头翁汤 - 热利
                baitouweng: {
                    name: "白头翁汤",
                    pattern: "厥阴热利",
                    symptoms: ["热利下重", "腹痛", "里急后重", "大便脓血"],
                    tongue: "舌红苔黄",
                    questions: [
                        "是否腹泻有脓血？",
                        "是否里急后重？",
                        "是否腹痛？",
                        "肛门是否灼热？"
                    ],
                    ingredients: "白头翁12g 黄柏12g 黄连12g 秦皮12g",
                    indications: "清热解毒，凉血止利",
                    note: "热利下重用白头翁"
                }
            }
        }
    },

    // 辨证论治流程
    diagnosisFlow: {
        step1: {
            title: "初步辨证 - 判断六经",
            description: "根据主要症状判断属于哪一经",
            questions: [
                "主要症状是什么？",
                "是否有发热？",
                "发热时是否怕冷？",
                "是否往来寒热？"
            ]
        },

        step2: {
            title: "确认证型",
            description: "确定是表证还是里证，寒证还是热证",
            questions: [
                "脉象是浮还是沉？",
                "是寒证还是热证？",
                "有汗还是无汗？"
            ]
        },

        step3: {
            title: "确定方剂",
            description: "根据具体症状选择对应方剂",
            questions: [
                "是否恶风？",
                "是否口渴？",
                "是否便秘？",
                "是否呕吐？"
            ]
        },

        step4: {
            title: "加减用药",
            description: "根据兼症进行药物加减",
            guidelines: {
                "喘": "加厚朴杏仁",
                "项强": "加葛根",
                "口苦": "加黄芩",
                "呕逆": "加半夏",
                "汗多": "加附子固表"
            }
        }
    },

    // 常见症状对应关系
    symptomMapping: {
        "发热恶寒有汗": ["太阳中风", "桂枝汤"],
        "发热恶寒无汗": ["太阳伤寒", "麻黄汤"],
        "往来寒热": ["少阳病", "小柴胡汤"],
        "但热不寒": ["阳明病", "白虎汤/承气汤"],
        "但寒不热": ["太阴病", "理中汤"],
        "但欲寐恶寒": ["少阴病", "四逆汤"],
        "消渴上热下寒": ["厥阴病", "乌梅丸"],
        "项背强几几有汗": ["太阳病", "桂枝加葛根汤"],
        "项背强几几无汗": ["太阳病", "葛根汤"],
        "身大热反欲近衣": ["真寒假热", "热药"],
        "身大寒反不欲衣": ["真热假寒", "寒药"]
    },

    // 药物归经与功效
    herbsProperty: {
        // 辛温解表药
        mahuang: { name: "麻黄", nature: "温", taste: "辛", meridians: ["肺", "膀胱"], effects: "发汗解表，宣肺平喘，利水消肿" },
        guizhi: { name: "桂枝", nature: "温", taste: "辛甘", meridians: ["心", "肺", "膀胱"], effects: "发汗解肌，温经通脉，助阳化气" },
        shengjiang: { name: "生姜", nature: "温", taste: "辛", meridians: ["肺", "脾", "胃"], effects: "解表散寒，温中止呕，温肺止咳" },
        gegen: { name: "葛根", nature: "凉", taste: "辛甘", meridians: ["脾", "胃"], effects: "解肌退热，升阳止泻，生津止渴" },

        // 清热药
        shigao: { name: "石膏", nature: "寒", taste: "辛甘", meridians: ["肺", "胃"], effects: "清热泻火，除烦止渴" },
        zhimu: { name: "知母", nature: "寒", taste: "苦甘", meridians: ["肺", "胃", "肾"], effects: "清热泻火，滋阴润燥" },
        huangqin: { name: "黄芩", nature: "寒", taste: "苦", meridians: ["肺", "胆", "脾", "大肠"], effects: "清热燥湿，泻火解毒，止血" },
        huanglian: { name: "黄连", nature: "寒", taste: "苦", meridians: ["心", "脾", "胃", "肝", "胆", "大肠"], effects: "清热燥湿，泻火解毒" },
        huangbai: { name: "黄柏", nature: "寒", taste: "苦", meridians: ["肾", "膀胱"], effects: "清热燥湿，泻火解毒，退虚热" },

        // 温里药
        fuzi: { name: "附子", nature: "热", taste: "辛甘", meridians: ["心", "肾", "脾"], effects: "回阳救逆，补火助阳，散寒止痛" },
        ganjiang: { name: "干姜", nature: "热", taste: "辛", meridians: ["脾", "胃", "肾", "心"], effects: "温中散寒，回阳通脉，温肺化饮" },
        wuzhuyu: { name: "吴茱萸", nature: "热", taste: "辛", meridians: ["肝", "脾", "胃", "肾"], effects: "散寒止痛，降逆止呕，助阳止泻" },

        // 补益药
        renzhi: { name: "人参", nature: "平", taste: "甘微苦", meridians: ["脾", "肺", "心"], effects: "大补元气，复脉固脱，补脾益肺，生津养血" },
        baishao: { name: "白芍", nature: "微寒", taste: "苦酸", meridians: ["肝", "脾"], effects: "养血调经，敛阴止汗，柔肝止痛，平抑肝阳" },
        gancao: { name: "甘草", nature: "平", taste: "甘", meridians: ["心", "肺", "脾", "胃"], effects: "补脾益气，清热解毒，祛痰止咳，缓急止痛，调和诸药" },
        baizhu: { name: "白术", nature: "温", taste: "甘苦", meridians: ["脾", "胃"], effects: "健脾益气，燥湿利水，止汗，安胎" },
        fuling: { name: "茯苓", nature: "平", taste: "甘淡", meridians: ["心", "肺", "脾", "肾"], effects: "利水消肿，渗湿健脾，宁心安神" },

        // 理气药
        chaihu: { name: "柴胡", nature: "微寒", taste: "辛苦", meridians: ["肝", "胆"], effects: "疏散退热，疏肝解郁，升举阳气" },
        banxia: { name: "半夏", nature: "温", taste: "辛", meridians: ["脾", "胃", "肺"], effects: "燥湿化痰，降逆止呕，消痞散结" },
        houpo: { name: "厚朴", nature: "温", taste: "苦辛", meridians: ["脾", "胃", "肺", "大肠"], effects: "燥湿消痰，下气除满" },
        zhiqiao: { name: "枳壳/枳实", nature: "微寒", taste: "苦辛酸", meridians: ["脾", "胃"], effects: "破气消积，化痰散痞" },

        // 泻下药
        dahuang: { name: "大黄", nature: "寒", taste: "苦", meridians: ["脾", "胃", "大肠", "肝", "心"], effects: "泻下攻积，清热泻火，凉血解毒，逐瘀通经" },
        mangxiao: { name: "芒硝", nature: "寒", taste: "咸苦", meridians: ["胃", "大肠"], effects: "泻下通便，润燥软坚，清热消肿" },

        // 其他重要药
        xixin: { name: "细辛", nature: "温", taste: "辛", meridians: ["肺", "肾", "心"], effects: "解表散寒，祛风止痛，通窍，温肺化饮" },
        wumei: { name: "乌梅", nature: "平", taste: "酸涩", meridians: ["肝", "脾", "肺", "大肠"], effects: "敛肺止咳，涩肠止泻，安蛔止痛，生津止渴" },
        danggui: { name: "当归", nature: "温", taste: "甘辛", meridians: ["肝", "心", "脾"], effects: "补血活血，调经止痛，润肠通便" }
    }
};

// 导出知识库
if (typeof module !== 'undefined' && module.exports) {
    module.exports = KnowledgeBase;
}