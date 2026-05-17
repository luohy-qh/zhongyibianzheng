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
                },

                // 葛根汤
                gegen_tang: {
                    name: "葛根汤",
                    pattern: "太阳病项背强几几",
                    symptoms: ["项背强几几", "无汗", "恶风", "发热"],
                    tongue: "淡红苔薄白",
                    questions: [
                        "后项背是否僵硬强直？",
                        "是否无汗？",
                        "是否怕风？"
                    ],
                    ingredients: "葛根12g 麻黄9g 桂枝6g 生姜9g 甘草6g 芍药6g 大枣12枚",
                    indications: "发汗解表，生津舒筋",
                    note: "无汗用此方，有汗用桂枝加葛根汤"
                },

                // 麻杏甘石汤
                maxing_ganshi: {
                    name: "麻杏甘石汤",
                    pattern: "太阳病汗出而喘",
                    symptoms: ["发热", "汗出", "喘", "口渴", "脉浮数"],
                    tongue: "舌红苔黄",
                    questions: [
                        "是否汗出而喘？",
                        "是否发热？",
                        "是否口渴？"
                    ],
                    ingredients: "麻黄9g 杏仁9g 甘草6g 石膏24g",
                    indications: "辛凉宣泄，清肺平喘",
                    note: "石膏倍于麻黄"
                },

                // 五苓散
                wuling_san: {
                    name: "五苓散",
                    pattern: "太阳蓄水证",
                    symptoms: ["小便不利", "口渴", "发热", "脉浮", "水入则吐"],
                    tongue: "苔白滑",
                    questions: [
                        "是否小便不利？",
                        "是否口渴？",
                        "是否水入即吐？"
                    ],
                    ingredients: "猪苓9g 泽泻15g 白术9g 茯苓9g 桂枝6g",
                    indications: "利水渗湿，温阳化气",
                    note: "多饮暖水助发汗"
                },

                // 桃核承气汤
                taohe_chengqi: {
                    name: "桃核承气汤",
                    pattern: "太阳蓄血证",
                    symptoms: ["小便自利", "其人如狂", "少腹急结", "发热"],
                    tongue: "舌有瘀斑",
                    questions: [
                        "是否少腹急结？",
                        "是否如狂发狂？",
                        "小便是否正常？"
                    ],
                    ingredients: "桃仁12g 大黄12g 桂枝6g 甘草6g 芒硝6g",
                    indications: "逐瘀泻热",
                    note: "饭前服"
                },

                // 抵当汤
                didang_tang: {
                    name: "抵当汤",
                    pattern: "太阳蓄血重证",
                    symptoms: ["少腹硬满", "小便自利", "脉微而沉", "其人发狂"],
                    tongue: "舌紫暗",
                    questions: [
                        "是否少腹硬满？",
                        "是否发狂？",
                        "小便是否正常？"
                    ],
                    ingredients: "水蛭30个 虻虫30个 桃仁20个 大黄9g",
                    indications: "破血逐瘀",
                    note: "药力峻猛"
                },

                // 抵当丸
                didang_wan: {
                    name: "抵当丸",
                    pattern: "太阳蓄血缓证",
                    symptoms: ["少腹满", "小便不利", "身黄"],
                    tongue: "舌紫暗",
                    questions: [
                        "是否少腹满？",
                        "是否身黄？"
                    ],
                    ingredients: "水蛭20个 虻虫20个 桃仁25个 大黄9g",
                    indications: "逐瘀泻热，缓消瘀血",
                    note: "丸剂，药力较缓"
                },

                // 大陷胸汤
                daxianxiong_tang: {
                    name: "大陷胸汤",
                    pattern: "结胸证",
                    symptoms: ["心下痛", "按之石硬", "脉沉紧", "潮热", "不大便"],
                    tongue: "舌上燥而渴",
                    questions: [
                        "心下是否按之石硬？",
                        "是否潮热？",
                        "是否不大便？"
                    ],
                    ingredients: "大黄10g 芒硝10g 甘遂1g",
                    indications: "泻热逐水，破结通便",
                    note: "甘遂末冲服"
                },

                // 大陷胸丸
                daxianxiong_wan: {
                    name: "大陷胸丸",
                    pattern: "结胸证",
                    symptoms: ["结胸", "项亦强", "如柔痉状"],
                    tongue: "舌苔黄腻",
                    questions: [
                        "是否项亦强？",
                        "是否如柔痉状？"
                    ],
                    ingredients: "大黄半斤 葶苈子半升 芒硝半升 杏仁半升",
                    indications: "泻热逐水，破结缓下",
                    note: "丸剂，药力较缓"
                },

                // 小陷胸汤
                xiaoxianxiong_tang: {
                    name: "小陷胸汤",
                    pattern: "小结胸证",
                    symptoms: ["心下痞", "按之则痛", "脉浮滑"],
                    tongue: "舌苔黄腻",
                    questions: [
                        "心下是否按之则痛？",
                        "脉是否浮滑？"
                    ],
                    ingredients: "黄连6g 半夏12g 栝楼实30g",
                    indications: "清热化痰，宽胸散结",
                    note: "治小结胸证"
                },

                // 文蛤散
        wenha_san: {
            name: "文蛤散",
            pattern: "太阳病渴欲饮水不止",
            symptoms: ["渴欲饮水", "不止"],
            tongue: "舌红少津",
            questions: [
                "是否渴欲饮水不止？"
            ],
            ingredients: "文蛤15g",
            indications: "清热生津，止渴",
            note: "文蛤五两"
        },

        // 白散
        bai_san: {
            name: "白散",
            pattern: "寒实结胸",
            symptoms: ["寒实结胸", "无热证"],
            tongue: "舌苔白滑",
            questions: [
                "是否结胸？",
                "是否无热证？"
            ],
            ingredients: "桔梗三分 巴豆一分 贝母三分",
            indications: "温寒逐水，涤痰破结",
            note: "白饮和服"
        },

        // 瓜蒂散
        guadi_san: {
            name: "瓜蒂散",
            pattern: "痰食停滞胸膈",
            symptoms: ["病如桂枝证", "头不痛", "项不强", "寸脉微浮", "胸中痞硬", "气上冲喉咽不得息"],
            tongue: "舌苔白腻",
            questions: [
                "是否胸中痞硬？",
                "是否气上冲喉咽不得息？"
            ],
            ingredients: "瓜蒂一分 赤小豆一分",
            indications: "涌吐痰涎宿食",
            note: "香豉七合煮取二合半，去滓，和散温顿服"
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
                dachengqi: {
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

                // 小承气汤
                xiaochengqi: {
                    name: "小承气汤",
                    pattern: "阳明腑实轻证",
                    symptoms: ["潮热", "谵语", "大便硬", "微烦", "腹大满"],
                    tongue: "舌红苔黄厚",
                    questions: [
                        "是否大便硬？",
                        "是否腹大满？",
                        "是否微烦？"
                    ],
                    ingredients: "大黄12g 厚朴6g 枳实9g",
                    indications: "轻下热结",
                    note: "无芒硝"
                },

                // 调胃承气汤
                tiaoweichengqi: {
                    name: "调胃承气汤",
                    pattern: "阳明腑实缓证",
                    symptoms: ["谵语", "胃中燥", "大便不通", "蒸蒸发热", "腹微满"],
                    tongue: "舌红苔黄燥",
                    questions: [
                        "是否胃中燥？",
                        "是否蒸蒸发热？",
                        "是否腹微满？"
                    ],
                    ingredients: "大黄12g 甘草6g 芒硝10g",
                    indications: "缓下热结",
                    note: "有甘草调和"
                },

                // 蜜煎导方
                mijian_dao: {
                    name: "蜜煎导方",
                    pattern: "阳明病津液内竭",
                    symptoms: ["自汗出", "小便自利", "大便硬"],
                    tongue: "舌红少津",
                    questions: [
                        "是否自汗出？",
                        "是否小便自利？"
                    ],
                    ingredients: "食蜜七合",
                    indications: "润肠通便",
                    note: "外导法"
                },

                // 猪胆汁导方
                zhudanchi_dao: {
                    name: "猪胆汁导方",
                    pattern: "阳明病津液内竭",
                    symptoms: ["大便硬"],
                    tongue: "舌红少津",
                    questions: [
                        "是否大便硬？"
                    ],
                    ingredients: "猪胆一枚",
                    indications: "清热润肠通便",
                    note: "外导法"
                },

                // 茵陈蒿汤
                yinchenhao_tang: {
                    name: "茵陈蒿汤",
                    pattern: "阳明湿热发黄",
                    symptoms: ["身黄", "目黄", "小便不利", "腹微满", "口渴"],
                    tongue: "舌红苔黄腻",
                    questions: [
                        "是否身黄目黄？",
                        "是否小便不利？",
                        "是否腹微满？"
                    ],
                    ingredients: "茵陈蒿30g 栀子15g 大黄9g",
                    indications: "清热利湿退黄",
                    note: "治阳明湿热发黄"
                },

                // 麻黄连轺赤小豆汤
                mahuanglianqiao: {
                    name: "麻黄连轺赤小豆汤",
                    pattern: "阳明湿热发黄兼表证",
                    symptoms: ["身黄", "发热", "无汗"],
                    tongue: "舌红苔黄腻",
                    questions: [
                        "是否身黄发热？",
                        "是否无汗？"
                    ],
                    ingredients: "麻黄6g 连轺6g 杏仁40个 赤小豆30g 大枣12枚 生梓白皮30g 生姜6g 甘草6g",
                    indications: "清热利湿，解表散邪",
                    note: "治湿热发黄兼表证"
                },

                // 栀子柏皮汤
                zhizibai_pi: {
                    name: "栀子柏皮汤",
                    pattern: "阳明湿热发黄",
                    symptoms: ["身黄", "发热"],
                    tongue: "舌红苔黄",
                    questions: [
                        "是否身黄发热？"
                    ],
                    ingredients: "肥栀子15个 甘草3g 黄柏6g",
                    indications: "清热利湿退黄",
                    note: "治湿热发黄"
                },

                // 葛根黄芩黄连汤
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

                // 黄黄连阿胶汤 - 少阴热化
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
        },

        // 附子汤 - 少阴寒化
        fuzi_tang: {
            name: "附子汤",
            pattern: "少阴寒化",
            symptoms: ["身体痛", "骨节痛", "手足寒", "脉沉"],
            tongue: "舌淡苔白",
            questions: [
                "是否身体痛？",
                "是否骨节痛？",
                "是否手足寒？",
                "脉是否沉？"
            ],
            ingredients: "附子15g 茯苓9g 人参6g 白术12g 芍药9g",
            indications: "温经散寒，助阳化湿",
            note: "附子汤治少阴寒化"
        },

        // 桃花汤 - 少阴下利便脓血
        taohua_tang: {
            name: "桃花汤",
            pattern: "少阴下利便脓血",
            symptoms: ["下利便脓血", "腹痛", "小便不利"],
            tongue: "舌淡苔白",
            questions: [
                "是否下利便脓血？",
                "是否腹痛？",
                "是否小便不利？"
            ],
            ingredients: "赤石脂30g 干姜3g 粳米30g",
            indications: "温中涩肠止利",
            note: "赤石脂一半煎服，一半末服"
        },

        // 猪肤汤 - 少阴咽痛
        zhufu_tang: {
            name: "猪肤汤",
            pattern: "少阴咽痛",
            symptoms: ["咽痛", "下利", "胸满", "心烦"],
            tongue: "舌红少津",
            questions: [
                "是否咽痛？",
                "是否下利？",
                "是否胸满心烦？"
            ],
            ingredients: "猪肤一斤",
            indications: "滋肾润肺，利咽止痛",
            note: "猪肤汤治少阴咽痛"
        },

        // 甘草汤 - 少阴咽痛
        gancao_tang: {
            name: "甘草汤",
            pattern: "少阴咽痛",
            symptoms: ["咽痛"],
            tongue: "舌淡红",
            questions: [
                "是否咽痛？"
            ],
            ingredients: "甘草6g",
            indications: "清热解毒利咽",
            note: "甘草汤治少阴咽痛"
        },

        // 桔梗汤 - 少阴咽痛
        jiegeng_tang: {
            name: "桔梗汤",
            pattern: "少阴咽痛",
            symptoms: ["咽痛", "喉痹"],
            tongue: "舌红苔黄",
            questions: [
                "是否咽痛喉痹？"
            ],
            ingredients: "桔梗3g 甘草6g",
            indications: "清热解毒，利咽排脓",
            note: "桔梗汤治少阴咽痛"
        },

        // 苦酒汤 - 少阴咽痛
        kujiu_tang: {
            name: "苦酒汤",
            pattern: "少阴咽痛",
            symptoms: ["咽中伤", "生疮", "不能语言", "声不出"],
            tongue: "舌红苔黄",
            questions: [
                "是否咽中生疮？",
                "是否不能语言？"
            ],
            ingredients: "半夏14枚 鸡子1枚",
            indications: "涤痰消肿，敛疮止痛",
            note: "苦酒汤治少阴咽痛"
        },

        // 半夏散及汤 - 少阴咽痛
        banxia_san: {
            name: "半夏散及汤",
            pattern: "少阴咽痛",
            symptoms: ["咽痛"],
            tongue: "舌淡苔白",
            questions: [
                "是否咽痛？"
            ],
            ingredients: "半夏 桂枝 甘草各等分",
            indications: "散寒通阳，涤痰开结",
            note: "半夏散治少阴咽痛"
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
                },

                // 柴胡加芒硝汤
        chaihu_jia_mangxiao: {
            name: "柴胡加芒硝汤",
            pattern: "少阳阳明合病",
            symptoms: ["伤寒十三日不解", "胸胁满而呕", "日晡所发潮热"],
            tongue: "舌红苔黄",
            questions: [
                "是否胸胁满而呕？",
                "是否日晡所发潮热？"
            ],
            ingredients: "柴胡6g 黄芩3g 人参3g 甘草3g 生姜3g 半夏3g 大枣4枚 芒硝6g",
            indications: "和解少阳，泻下里实",
            note: "柴胡加芒硝汤治少阳阳明合病"
        },

        // 柴胡桂枝干姜汤
        chaihu_guizhi_ganjiang: {
            name: "柴胡桂枝干姜汤",
            pattern: "少阳病兼水饮",
            symptoms: ["往来寒热", "胸胁满微结", "小便不利", "渴", "不呕", "但头汗出"],
            tongue: "舌红苔白腻",
            questions: [
                "是否往来寒热？",
                "是否胸胁满微结？",
                "是否小便不利？",
                "是否渴？"
            ],
            ingredients: "柴胡24g 桂枝9g 干姜6g 栝楼根12g 黄芩9g 牡蛎6g 甘草6g",
            indications: "和解少阳，温化水饮",
            note: "治少阳病兼水饮"
        },

        // 柴胡加龙骨牡蛎汤
        chaihu_jia_longgu_muli: {
            name: "柴胡加龙骨牡蛎汤",
            pattern: "少阳病兼心神不宁",
            symptoms: ["胸满", "烦惊", "谵语", "一身尽重", "不可转侧", "心悸", "小便不利"],
            tongue: "舌红苔黄腻",
            questions: [
                "是否胸满烦惊？",
                "是否谵语？",
                "是否一身尽重？"
            ],
            ingredients: "柴胡12g 龙骨4.5g 黄芩4.5g 生姜4.5g 铅丹4.5g 人参4.5g 桂枝4.5g 茯苓4.5g 半夏6g 大黄6g 牡蛎4.5g 大枣6枚",
            indications: "和解少阳，通阳泻热，重镇安神",
            note: "治少阳病兼心神不宁"
        },

        // 半夏泻心汤
        banxia_xiexin: {
            name: "半夏泻心汤",
            pattern: "寒热错杂痞证",
            symptoms: ["心下痞", "但满不痛", "干呕", "肠鸣", "下利"],
            tongue: "舌淡苔黄腻",
            questions: [
                "是否心下痞但满不痛？",
                "是否干呕？",
                "是否肠鸣下利？"
            ],
            ingredients: "半夏12g 黄芩9g 干姜9g 人参9g 黄连3g 大枣12枚 甘草9g",
            indications: "寒热平调，消痞散结",
            note: "半夏泻心汤治寒热错杂痞证"
        },

        // 生姜泻心汤
        shengjiang_xiexin: {
            name: "生姜泻心汤",
            pattern: "水热互结痞证",
            symptoms: ["心下痞硬", "干噫食臭", "腹中雷鸣", "下利"],
            tongue: "舌淡苔白腻",
            questions: [
                "是否心下痞硬？",
                "是否干噫食臭？",
                "是否腹中雷鸣下利？"
            ],
            ingredients: "生姜12g 甘草9g 人参9g 干姜3g 黄芩9g 半夏12g 黄连3g 大枣12枚",
            indications: "和胃消痞，宣散水气",
            note: "生姜泻心汤治水热互结痞证"
        },

        // 甘草泻心汤
        gancao_xiexin: {
            name: "甘草泻心汤",
            pattern: "寒热错杂痞证",
            symptoms: ["心下痞硬而满", "干呕", "心烦不得安", "下利日数十行", "谷不化"],
            tongue: "舌淡苔黄腻",
            questions: [
                "是否心下痞硬而满？",
                "是否心烦不得安？",
                "是否下利日数十行？"
            ],
            ingredients: "甘草12g 黄芩9g 干姜9g 半夏12g 大枣12枚 黄连3g",
            indications: "和胃补中，消痞止利",
            note: "甘草泻心汤治寒热错杂痞证"
        },

        // 大黄黄连泻心汤
        dahuang_huanglian: {
            name: "大黄黄连泻心汤",
            pattern: "热痞",
            symptoms: ["心下痞", "按之濡", "其脉关上浮"],
            tongue: "舌红苔黄",
            questions: [
                "是否心下痞按之濡？",
                "脉是否关上浮？"
            ],
            ingredients: "大黄6g 黄连3g",
            indications: "清热消痞",
            note: "麻沸汤渍之"
        },

        // 附子泻心汤
        fuzi_xiexin: {
            name: "附子泻心汤",
            pattern: "热痞兼阳虚",
            symptoms: ["心下痞", "而复恶寒汗出"],
            tongue: "舌淡苔黄",
            questions: [
                "是否心下痞？",
                "是否恶寒汗出？"
            ],
            ingredients: "大黄6g 黄连3g 黄芩3g 附子9g",
            indications: "清热消痞，温阳固表",
            note: "附子别煮取汁"
        },

        // 旋覆代赭汤
        xuanfu_daizhe: {
            name: "旋覆代赭汤",
            pattern: "胃虚痰阻痞证",
            symptoms: ["心下痞硬", "噫气不除"],
            tongue: "舌淡苔白腻",
            questions: [
                "是否心下痞硬？",
                "是否噫气不除？"
            ],
            ingredients: "旋覆花9g 代赭石3g 人参6g 半夏12g 甘草9g 生姜15g 大枣12枚",
            indications: "降逆化痰，益气和胃",
            note: "旋覆代赭汤治胃虚痰阻痞证"
        },

        // 厚朴生姜半夏甘草人参汤
        houpu_shengjiang: {
            name: "厚朴生姜半夏甘草人参汤",
            pattern: "脾虚气滞腹胀",
            symptoms: ["发汗后", "腹胀满"],
            tongue: "舌淡苔白",
            questions: [
                "是否腹胀满？"
            ],
            ingredients: "厚朴24g 生姜24g 半夏12g 甘草6g 人参3g",
            indications: "健脾温运，宽中除满",
            note: "厚朴生姜半夏甘草人参汤治脾虚气滞腹胀"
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
                        "是否腹泻完谷？",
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
                },

                // 桂枝加大黄汤 - 太阴腹满痛
                guizhi_jia_dahuang: {
                    name: "桂枝加大黄汤",
                    pattern: "太阴腹满痛",
                    symptoms: ["腹满", "腹痛拒按", "大实痛"],
                    tongue: "舌红苔黄",
                    questions: [
                        "是否大实痛？",
                        "是否腹痛拒按？"
                    ],
                    ingredients: "桂枝9g 白芍18g 炙甘草6g 大黄6g 生姜9g 大枣12枚",
                    indications: "调和营卫，通腑泻实",
                    note: "桂枝加大黄汤治太阴腹满痛"
                },

                // 理中丸
                lizhong_wan: {
                    name: "理中丸",
                    pattern: "太阴病",
                    symptoms: ["腹满", "呕吐", "食不下", "下利", "腹痛", "不渴", "手足温"],
                    tongue: "舌淡苔白",
                    questions: [
                        "是否腹满呕吐？",
                        "是否食不下？",
                        "是否下利腹痛？"
                    ],
                    ingredients: "人参 干姜 甘草 白术各三两",
                    indications: "温中散寒，健脾补气",
                    note: "理中丸治太阴病"
                },

                // 四逆汤 - 少阴寒化
                sini: {
                    name: "四逆汤",
                    pattern: "少阴寒化",
                    symptoms: ["恶寒蜷卧", "四肢厥冷", "下利清谷", "脉微细", "但欲寐"],
                    tongue: "淡白苔水滑",
                    questions: [
                        "是否怕冷想睡？",
                        "四肢是否冰冷？",
                        "是否腹泻完谷？",
                        "脉是否极微？"
                    ],
                    ingredients: "附子9g 干姜9g 炙甘草12g",
                    indications: "回阳救逆，温肾壮火",
                    note: "生附子强心，干姜温中"
                },

                // 通脉四逆汤 - 少阴寒化重证
                tongmai_sini: {
                    name: "通脉四逆汤",
                    pattern: "少阴寒化重证",
                    symptoms: ["四肢厥冷", "下利清谷", "脉微欲绝", "身反不恶寒", "面色赤"],
                    tongue: "舌淡苔白滑",
                    questions: [
                        "是否身反不恶寒？",
                        "是否面色赤？",
                        "是否脉微欲绝？"
                    ],
                    ingredients: "甘草6g 附子大者一枚 干姜9g",
                    indications: "回阳通脉，破阴回阳",
                    note: "通脉四逆汤治少阴寒化重证"
                },

                // 通脉四逆加猪胆汁汤
                tongmai_sini_jia_zhudanzhi: {
                    name: "通脉四逆加猪胆汁汤",
                    pattern: "少阴寒化重证",
                    symptoms: ["吐已下断", "汗出而厥", "四肢拘急不解", "脉微欲绝"],
                    tongue: "舌淡苔白滑",
                    questions: [
                        "是否吐已下断？",
                        "是否汗出而厥？",
                        "是否四肢拘急不解？"
                    ],
                    ingredients: "甘草6g 附子大者一枚 干姜9g 猪胆汁半合",
                    indications: "回阳通脉，益阴和阳",
                    note: "通脉四逆加猪胆汁汤治少阴寒化重证"
                },

                // 白通汤
                baitong: {
                    name: "白通汤",
                    pattern: "少阴寒化",
                    symptoms: ["下利", "脉微"],
                    tongue: "舌淡苔白",
                    questions: [
                        "是否下利？",
                        "脉是否微？"
                    ],
                    ingredients: "葱白4茎 干姜3g 附子15g",
                    indications: "破阴回阳，宣通上下",
                    note: "白通汤治少阴寒化"
                },

                // 白通加猪胆汁汤
                baitong_jia_zhudanzhi: {
                    name: "白通加猪胆汁汤",
                    pattern: "少阴寒化",
                    symptoms: ["下利", "脉微", "厥逆", "干呕", "烦"],
                    tongue: "舌淡苔白",
                    questions: [
                        "是否厥逆？",
                        "是否干呕？",
                        "是否烦？"
                    ],
                    ingredients: "葱白4茎 干姜3g 附子15g 人尿五合 猪胆汁一合",
                    indications: "破阴回阳，宣通上下，益阴和阳",
                    note: "白通加猪胆汁汤治少阴寒化"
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

                // 麻黄细辛附子汤 - 太少两感
                mahuang_fuzi_xixin: {
                    name: "麻黄细辛附子汤",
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

                // 麻黄附子甘草汤 - 太少两感
                mahuang_fuzi_gancao: {
                    name: "麻黄附子甘草汤",
                    pattern: "太少两感",
                    symptoms: ["少阴病", "得之二三日", "无里证"],
                    tongue: "舌淡苔白",
                    questions: [
                        "是否得之二三日？",
                        "是否无里证？"
                    ],
                    ingredients: "麻黄6g 附子9g 甘草6g",
                    indications: "温经解表，兼顾正气",
                    note: "太少两感，外寒内虚"
                }
            }
        },

        // 少阴病 - 心肾虚衰
        shaoyin: {
            name: "少阴病",
            description: "病在心肾，阳虚阴盛",
            primarySymptoms: ["但欲寐", "恶寒蜷卧", "手足厥冷", "脉微细", "下利清谷"],
            formulas: {
                // 四逆汤 - 少阴寒化
                sini: {
                    name: "四逆汤",
                    pattern: "少阴寒化",
                    symptoms: ["恶寒蜷卧", "四肢厥冷", "下利清谷", "脉微细", "但欲寐"],
                    tongue: "淡白苔水滑",
                    questions: [
                        "是否怕冷想睡？",
                        "四肢是否冰冷？",
                        "是否腹泻完谷？",
                        "脉是否极微？"
                    ],
                    ingredients: "附子9g 干姜9g 炙甘草12g",
                    indications: "回阳救逆，温肾壮火",
                    note: "生附子强心，干姜温中"
                },

                // 通脉四逆汤 - 少阴寒化重证
                tongmai_sini: {
                    name: "通脉四逆汤",
                    pattern: "少阴寒化重证",
                    symptoms: ["四肢厥冷", "下利清谷", "脉微欲绝", "身反不恶寒", "面色赤"],
                    tongue: "淡白苔水滑",
                    questions: [
                        "是否身反不恶寒？",
                        "是否面色赤？",
                        "是否脉微欲绝？"
                    ],
                    ingredients: "甘草6g 附子大者一枚 干姜9g",
                    indications: "回阳通脉，破阴回阳",
                    note: "通脉四逆汤治少阴寒化重证"
                },

                // 通脉四逆加猪胆汁汤
                tongmai_sini_jia_zhudanzhi: {
                    name: "通脉四逆加猪胆汁汤",
                    pattern: "少阴寒化重证",
                    symptoms: ["吐已下断", "汗出而厥", "四肢拘急不解", "脉微欲绝"],
                    tongue: "淡白苔水滑",
                    questions: [
                        "是否吐已下断？",
                        "是否汗出而厥？",
                        "是否四肢拘急不解？"
                    ],
                    ingredients: "甘草6g 附子大者一枚 干姜9g 猪胆汁半合",
                    indications: "回阳通脉，益阴和阳",
                    note: "通脉四逆加猪胆汁汤治少阴寒化重证"
                },

                // 白通汤
                baitong: {
                    name: "白通汤",
                    pattern: "少阴寒化",
                    symptoms: ["下利", "脉微"],
                    tongue: "舌淡苔白",
                    questions: [
                        "是否下利？",
                        "脉是否微？"
                    ],
                    ingredients: "葱白4茎 干姜3g 附子15g",
                    indications: "破阴回阳，宣通上下",
                    note: "白通汤治少阴寒化"
                },

                // 白通加猪胆汁汤
                baitong_jia_zhudanzhi: {
                    name: "白通加猪胆汁汤",
                    pattern: "少阴寒化",
                    symptoms: ["下利", "脉微", "厥逆", "干呕", "烦"],
                    tongue: "舌淡苔白",
                    questions: [
                        "是否厥逆？",
                        "是否干呕？",
                        "是否烦？"
                    ],
                    ingredients: "葱白4茎 干姜3g 附子15g 人尿五合 猪胆汁一合",
                    indications: "破阴回阳，宣通上下，益阴和阳",
                    note: "白通加猪胆汁汤治少阴寒化"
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

                // 麻黄细辛附子汤 - 太少两感
                mahuang_fuzi_xixin: {
                    name: "麻黄细辛附子汤",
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

                // 麻黄附子甘草汤 - 太少两感
                mahuang_fuzi_gancao: {
                    name: "麻黄附子甘草汤",
                    pattern: "太少两感",
                    symptoms: ["少阴病", "得之二三日", "无里证"],
                    tongue: "舌淡苔白",
                    questions: [
                        "是否得之二三日？",
                        "是否无里证？"
                    ],
                    ingredients: "麻黄6g 附子9g 甘草6g",
                    indications: "温经解表，兼顾正气",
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
                },

                // 附子汤 - 少阴寒化
                fuzi_tang: {
                    name: "附子汤",
                    pattern: "少阴寒化",
                    symptoms: ["身体痛", "骨节痛", "手足寒", "脉沉"],
                    tongue: "舌淡苔白",
                    questions: [
                        "是否身体痛？",
                        "是否骨节痛？",
                        "是否手足寒？",
                        "脉是否沉？"
                    ],
                    ingredients: "附子15g 茯苓9g 人参6g 白术12g 芍药9g",
                    indications: "温经散寒，助阳化湿",
                    note: "附子汤治少阴寒化"
                },

                // 桃花汤 - 少阴下利便脓血
                taohua_tang: {
                    name: "桃花汤",
                    pattern: "少阴下利便脓血",
                    symptoms: ["下利便脓血", "腹痛", "小便不利"],
                    tongue: "舌淡苔白",
                    questions: [
                        "是否下利便脓血？",
                        "是否腹痛？",
                        "是否小便不利？"
                    ],
                    ingredients: "赤石脂30g 干姜3g 粳米30g",
                    indications: "温中涩肠止利",
                    note: "赤石脂一半煎服，一半末服"
                },

                // 猪肤汤 - 少阴咽痛
                zhufu_tang: {
                    name: "猪肤汤",
                    pattern: "少阴咽痛",
                    symptoms: ["咽痛", "下利", "胸满", "心烦"],
                    tongue: "舌红少津",
                    questions: [
                        "是否咽痛？",
                        "是否下利？",
                        "是否胸满心烦？"
                    ],
                    ingredients: "猪肤一斤",
                    indications: "滋肾润肺，利咽止痛",
                    note: "猪肤汤治少阴咽痛"
                },

                // 甘草汤 - 少阴咽痛
                gancao_tang: {
                    name: "甘草汤",
                    pattern: "少阴咽痛",
                    symptoms: ["咽痛"],
                    tongue: "舌淡红",
                    questions: [
                        "是否咽痛？"
                    ],
                    ingredients: "甘草6g",
                    indications: "清热解毒利咽",
                    note: "甘草汤治少阴咽痛"
                },

                // 桔梗汤 - 少阴咽痛
                jiegeng_tang: {
                    name: "桔梗汤",
                    pattern: "少阴咽痛",
                    symptoms: ["咽痛", "喉痹"],
                    tongue: "舌红苔黄",
                    questions: [
                        "是否咽痛喉痹？"
                    ],
                    ingredients: "桔梗3g 甘草6g",
                    indications: "清热解毒，利咽排脓",
                    note: "桔梗汤治少阴咽痛"
                },

                // 苦酒汤 - 少阴咽痛
                kujiu_tang: {
                    name: "苦酒汤",
                    pattern: "少阴咽痛",
                    symptoms: ["咽中伤", "生疮", "不能语言", "声不出"],
                    tongue: "舌红苔黄",
                    questions: [
                        "是否咽中生疮？",
                        "是否不能语言？"
                    ],
                    ingredients: "半夏14枚 鸡子1枚",
                    indications: "涤痰消肿，敛疮止痛",
                    note: "苦酒汤治少阴咽痛"
                },

                // 半夏散及汤 - 少阴咽痛
                banxia_san: {
                    name: "半夏散及汤",
                    pattern: "少阴咽痛",
                    symptoms: ["咽痛"],
                    tongue: "舌淡苔白",
                    questions: [
                        "是否咽痛？"
                    ],
                    ingredients: "半夏 桂枝 甘草各等分",
                    indications: "散寒通阳，涤痰开结",
                    note: "半夏散治少阴咽痛"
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

                // 当归四逆加吴茱萸生姜汤 - 血虚寒厥加内有久寒
                danggui_sini_jia_wuzhuyu: {
                    name: "当归四逆加吴茱萸生姜汤",
                    pattern: "血虚寒厥加内有久寒",
                    symptoms: ["手足厥寒", "内有久寒", "脉细欲绝", "呕吐", "头痛"],
                    tongue: "淡白苔",
                    questions: [
                        "是否内有久寒？",
                        "是否呕吐头痛？"
                    ],
                    ingredients: "当归12g 桂枝9g 白芍9g 细辛6g 炙甘草6g 通草6g 大枣25枚 吴茱萸6g 生姜18g",
                    indications: "养血温经，散寒通脉，温胃止呕",
                    note: "加吴茱萸生姜治内有久寒"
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
                },

                // 麻黄升麻汤 - 厥阴病上热下寒
                mahuang_shengma: {
                    name: "麻黄升麻汤",
                    pattern: "厥阴病上热下寒",
                    symptoms: ["伤寒六七日", "大下后", "寸脉沉而迟", "手足厥逆", "下部脉不至", "咽喉不利", "唾脓血", "泄利不止"],
                    tongue: "舌红苔白",
                    questions: [
                        "是否咽喉不利？",
                        "是否唾脓血？",
                        "是否泄利不止？"
                    ],
                    ingredients: "麻黄7.5g 升麻3.5g 当归3.5g 知母2.5g 黄芩2.5g 葳蕤2.5g 芍药1g 天门冬1g 桂枝1g 茯苓1g 甘草1g 石膏1g 白术1g 干姜1g",
                    indications: "发越阳气，清上温下，解毒排脓",
                    note: "麻黄升麻汤治厥阴病上热下寒"
                },

                // 干姜黄芩黄连人参汤 - 厥阴病上热下寒
                ganjiang_huangqin_huanglian_renshen: {
                    name: "干姜黄芩黄连人参汤",
                    pattern: "厥阴病上热下寒",
                    symptoms: ["呕吐", "食入即吐", "下利"],
                    tongue: "舌红苔白",
                    questions: [
                        "是否食入即吐？",
                        "是否下利？"
                    ],
                    ingredients: "干姜 黄芩 黄连 人参各三两",
                    indications: "清上温下，降逆止呕",
                    note: "干姜黄芩黄连人参汤治厥阴病上热下寒"
                },

                // 四逆加人参汤 - 少阴寒化
                sini_jia_renshen: {
                    name: "四逆加人参汤",
                    pattern: "少阴寒化",
                    symptoms: ["恶寒", "脉微", "利止亡血"],
                    tongue: "舌淡苔白",
                    questions: [
                        "是否恶寒脉微？",
                        "是否利止亡血？"
                    ],
                    ingredients: "甘草6g 附子大者一枚 干姜4.5g 人参3g",
                    indications: "回阳救逆，益气生津",
                    note: "四逆加人参汤治少阴寒化"
                },

                // 理中丸 - 太阴病
                lizhong_wan_jueyin: {
                    name: "理中丸",
                    pattern: "太阴病",
                    symptoms: ["腹满", "呕吐", "食不下", "下利", "腹痛", "不渴", "手足温"],
                    tongue: "舌淡苔白",
                    questions: [
                        "是否腹满呕吐？",
                        "是否食不下？",
                        "是否下利腹痛？"
                    ],
                    ingredients: "人参 干姜 甘草 白术各三两",
                    indications: "温中散寒，健脾补气",
                    note: "理中丸治太阴病"
                },

                // 乌梅丸 - 厥阴病
                wumei_wan_jueyin: {
                    name: "乌梅丸",
                    pattern: "厥阴病",
                    symptoms: ["蛔厥", "静而复时烦", "得食而呕", "吐蛔"],
                    tongue: "舌红苔黄白相间",
                    questions: [
                        "是否蛔厥？",
                        "是否静而复时烦？",
                        "是否得食而呕？",
                        "是否吐蛔？"
                    ],
                    ingredients: "乌梅三百枚 细辛六两 干姜十两 黄连十六两 当归四两 附子六两 蜀椒四两 桂枝六两 人参六两 黄柏六两",
                    indications: "温脏安蛔，寒热并调",
                    note: "乌梅丸治厥阴病蛔厥"
                },

                // 小承气汤 - 阳明病
                xiaochengqi_jueyin: {
                    name: "小承气汤",
                    pattern: "阳明病",
                    symptoms: ["下利", "谵语", "有燥屎"],
                    tongue: "舌红苔黄厚",
                    questions: [
                        "是否下利谵语？",
                        "是否有燥屎？"
                    ],
                    ingredients: "大黄12g 厚朴6g 枳实9g",
                    indications: "轻下热结",
                    note: "小承气汤治阳明病"
                },

                // 栀子豉汤 - 阳明病
                zhizi_chi_jueyin: {
                    name: "栀子豉汤",
                    pattern: "阳明病",
                    symptoms: ["下利后更烦", "按之心下濡"],
                    tongue: "舌红苔薄黄",
                    questions: [
                        "是否下利后更烦？",
                        "按之心下是否濡？"
                    ],
                    ingredients: "栀子14枚 香豉4g",
                    indications: "清热除烦",
                    note: "栀子豉汤治阳明病"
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
        huangbo: { name: "黄柏", nature: "寒", taste: "苦", meridians: ["肾", "膀胱"], effects: "清热燥湿，泻火解毒，退虚热" },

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
    },

    // 完整症状分类数据
    symptomCategories: [
        {
            category: '发热恶寒',
            items: ['发热', '恶寒', '恶风', '无汗', '有汗', '寒热往来', '潮热', '手足逆冷', '但热不寒', '往来寒热', '热多寒少', '寒热胜负', '身大热', '微热', '烦热', '手足温', '四肢厥逆', '热厥', '寒厥', '发热恶寒', '无热恶寒']
        },
        {
            category: '头颈症状',
            items: ['头痛', '项背强', '头晕', '目眩', '口苦', '咽干', '目赤', '鼻鸣', '鼻衄', '偏头痛', '巅顶痛', '眉棱骨痛', '头项强痛', '颈项强', '头摇', '头重', '目涩', '目不了了', '视物不清', '耳鸣', '耳聋', '咽痛', '咽中生疮', '口燥', '口中和', '口不仁', '齿痛', '面赤', '面色苍白', '面色黧黑']
        },
        {
            category: '身体症状',
            items: ['身痛', '骨节痛', '腰痛', '四肢沉重', '身体痛', '一身尽痛', '肌肤甲错', '身重', '身肿', '身黄', '身微肿', '身体枯燥', '身瞤动', '振振欲擗地', '筋惕肉瞤', '四肢拘急', '四肢疼痛', '手足烦热', '手足汗出', '手足濈然汗出', '手足冷', '腿软', '膝胫酸软', '痿软', '瘫痪']
        },
        {
            category: '脾胃症状',
            items: ['呕吐', '干呕', '喜呕', '不欲饮食', '心烦喜呕', '腹满', '腹痛', '下利', '便秘', '不大便', '小便不利', '小便数', '渴欲饮水', '口干', '腹中痛', '腹中急痛', '腹中雷鸣', '心下痞', '心下悸', '心下支结', '心下满', '心下硬满', '心下痛', '心下逆满', '胃中有邪气', '食不下', '饥不欲食', '能食', '不能食', '消谷善饥', '默默不欲饮食', '喜温饮', '喜冷饮', '渴欲热饮', '渴欲冷饮', '水入即吐', '食谷欲呕', '干噫食臭', '下利清谷', '下利脓血', '下利不止', '下利重利', '热利', '寒利', '水样便', '小便清长', '小便短赤', '小便涩痛', '遗尿', '失禁']
        },
        {
            category: '心肺症状',
            items: ['咳嗽', '喘', '短气', '胸闷', '心悸', '心烦', '不得眠', '烦躁', '谵语', '胸中窒', '胸胁苦满', '胸中痞硬', '胸中有热', '胸中有寒', '气上冲胸', '气上撞心', '心动悸', '怔忡', '心慌', '心痛', '心懊憹', '不得卧', '但欲寐', '嗜睡', '失眠', '多梦', '易惊醒', '烦躁不安', '神昏', '郑声', '独语', '语言不利', '言语謇涩', '舌强', '舌卷', '咳逆', '痰多', '痰饮', '痰白清稀', '痰黄粘稠', '干咳无痰', '咽痒', '气喘', '喘息', '鼻煽', '喉中水鸡声', '喉中痰鸣', '干呕', '呃逆']
        },
        {
            category: '其他症状',
            items: ['汗出', '盗汗', '自汗', '发黄', '便血', '吐脓血', '腹痛拒按', '但头汗出', '额上汗出', '周身汗出', '时时汗出', '汗出不止', '大汗出', '面色萎黄', '面色潮红', '面目身黄', '皮肤瘙痒', '风疹', '湿疹', '疮疡', '痈肿', '疔疮', '痔疮', '脱肛', '月经不调', '带下', '崩漏', '闭经', '痛经', '少腹硬满', '少腹急结', '少腹满', '阴中痒', '阴囊收缩', '睾丸疼痛', '阳痿', '遗精', '早泄', '精液稀少', '舌苔薄白', '舌苔白', '舌苔黄', '舌苔厚腻', '舌质红', '舌质淡', '舌有齿痕', '脉浮', '脉沉', '脉迟', '脉数', '脉滑', '脉涩', '脉弦', '脉紧', '脉缓', '脉细', '脉微', '脉弱']
        },
        {
            category: '情志症状',
            items: ['默默', '心烦', '烦躁', '躁烦', '心中懊憹', '郁郁微烦', '烦惊', '易怒', '抑郁', '焦虑', '惊悸', '恐惧', '健忘', '恍惚', '神志不清', '昏厥']
        },
        {
            category: '妇科症状',
            items: ['月经不调', '痛经', '闭经', '崩漏', '带下', '带下清稀', '带下黄稠', '阴痒', '妊娠恶阻', '胎动不安', '产后发热', '产后腹痛', '产后血晕', '妇人脏躁', '热入血室', '经水适断', '经水适来', '月经量少', '月经量多', '血块', '乳房胀痛', '乳头溢液']
        },
        {
            category: '儿科症状',
            items: ['小儿发热', '小儿咳嗽', '小儿泄泻', '小儿便秘', '小儿厌食', '小儿疳积', '小儿惊风', '小儿夜啼', '小儿遗尿', '小儿湿疹', '小儿麻疹', '小儿水痘', '小儿腮腺炎', '小儿肺炎', '小儿哮喘', '小儿腹泻', '小儿腹痛', '小儿呕吐']
        },
        {
            category: '皮肤症状',
            items: ['皮肤瘙痒', '风疹', '荨麻疹', '湿疹', '带状疱疹', '痤疮', '疮疡', '痈疽', '丹毒', '疔疮', '面瘫', '斑疹', '丘疹', '水疱', '脓疱', '糜烂', '溃疡', '皲裂', '干燥', '油腻', '色素沉着', '疤痕', '疥癣']
        }
    ]
};

// 导出知识库
if (typeof module !== 'undefined' && module.exports) {
    module.exports = KnowledgeBase;
}