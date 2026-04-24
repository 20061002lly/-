// 文化数据
const cultureData = [
    {
        id: 1,
        name: "江南文化",
        description: "江南文化是中国长江以南地区的地域文化，以苏州、杭州为代表，具有精致、典雅的特点。",
        location: "江苏、浙江、上海等地",
        intangible: "昆曲、苏州评弹、杭州丝绸",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Jiangnan%20water%20town%20with%20traditional%20architecture&image_size=landscape_16_9",
        intangibleItems: [
            {
                name: "昆曲",
                description: "昆曲是中国最古老的戏曲剧种之一，起源于元代末年的江苏昆山一带。昆曲以其优美的唱腔、细腻的表演和丰富的剧目而闻名，被誉为'百戏之祖'。",
                inheritor: "传承人：王芳，国家级非物质文化遗产昆曲代表性传承人",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Kunqu%20Opera%20performance%20with%20traditional%20costumes&image_size=landscape_16_9"
            },
            {
                name: "苏州评弹",
                description: "苏州评弹是苏州地区的传统说唱艺术，包括评话和弹词两种形式。评弹以其优美的唱腔、生动的表演和丰富的内容而深受人们喜爱。",
                inheritor: "传承人：盛小云，国家级非物质文化遗产苏州评弹代表性传承人",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Suzhou%20Pingtan%20performance%20with%20traditional%20musical%20instruments&image_size=landscape_16_9"
            },
            {
                name: "杭州丝绸",
                description: "杭州丝绸是杭州地区的传统丝织工艺，以其质地柔软、光泽度高、色彩鲜艳而闻名。杭州丝绸的历史可以追溯到春秋战国时期。",
                inheritor: "传承人：钱小萍，国家级非物质文化遗产杭罗织造技艺代表性传承人",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Hangzhou%20silk%20weaving%20traditional%20craftsmanship&image_size=landscape_16_9"
            },
            {
                name: "苏绣",
                description: "苏绣是苏州地区的传统刺绣工艺，以其精细的针法、丰富的色彩和生动的图案而闻名。苏绣的历史可以追溯到春秋战国时期。",
                inheritor: "传承人：姚建萍，国家级非物质文化遗产苏绣代表性传承人",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Suzhou%20embroidery%20intricate%20patterns&image_size=landscape_16_9"
            },
            {
                name: "紫砂陶艺",
                description: "紫砂陶艺是宜兴地区的传统制陶工艺，以其独特的材质和精湛的工艺而闻名。紫砂壶是紫砂陶艺的代表作品。",
                inheritor: "传承人：顾景舟，国家级非物质文化遗产紫砂陶艺代表性传承人",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Yixing%20purple%20clay%20teapot%20traditional%20craftsmanship&image_size=landscape_16_9"
            }
        ],
        scenicSpots: [
            {
                name: "苏州园林",
                description: "苏州园林是中国古典园林的代表，以其精巧的设计、优美的景观和丰富的文化内涵而闻名。拙政园、留园、网师园等都是苏州园林的代表作品。",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Suzhou%20classical%20garden%20with%20pavilions%20and%20ponds&image_size=landscape_16_9"
            },
            {
                name: "杭州西湖",
                description: "杭州西湖是中国著名的风景名胜区，以其秀丽的湖光山色和丰富的历史文化而闻名。西湖十景是西湖的代表性景观。",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Hangzhou%20West%20Lake%20scenic%20view%20with%20pagoda&image_size=landscape_16_9"
            },
            {
                name: "周庄古镇",
                description: "周庄古镇是江南水乡的代表，以其保存完好的明清建筑、优美的水乡风光和丰富的文化内涵而闻名。",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Zhouzhuang%20ancient%20water%20town%20with%20bridges%20and%20canals&image_size=landscape_16_9"
            },
            {
                name: "乌镇",
                description: "乌镇是江南水乡的代表，以其保存完好的明清建筑、优美的水乡风光和丰富的文化内涵而闻名。乌镇也是世界互联网大会的永久会址。",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Wuzhen%20ancient%20water%20town%20traditional%20architecture&image_size=landscape_16_9"
            },
            {
                name: "西塘古镇",
                description: "西塘古镇是江南水乡的代表，以其保存完好的明清建筑、优美的水乡风光和丰富的文化内涵而闻名。",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Xitang%20ancient%20water%20town%20with%20traditional%20houses&image_size=landscape_16_9"
            }
        ],
        exhibitions: [
            {
                name: "苏州博物馆",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Suzhou%20Museum%20modern%20architecture%20with%20traditional%20elements&image_size=landscape_16_9",
                openTime: "9:00-17:00（16:00停止入场），周一闭馆",
                address: "江苏省苏州市姑苏区东北街204号",
                ticket: "免费",
                contact: "0512-67575666"
            },
            {
                name: "杭州中国丝绸博物馆",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=China%20Silk%20Museum%20in%20Hangzhou&image_size=landscape_16_9",
                openTime: "9:00-17:00（16:30停止入场），周一闭馆",
                address: "浙江省杭州市西湖区玉皇山路73-1号",
                ticket: "免费",
                contact: "0571-87035150"
            },
            {
                name: "昆曲博物馆",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Kunqu%20Opera%20Museum%20traditional%20architecture&image_size=landscape_16_9",
                openTime: "9:00-17:00，周一闭馆",
                address: "江苏省苏州市姑苏区中张家巷14号",
                ticket: "免费",
                contact: "0512-67272473"
            }
        ],
        travelInfo: {
            bestTime: "春季（3-5月）和秋季（9-11月）是江南地区的最佳旅游时间，此时气候宜人，景色优美。",
            itinerary: [
                "Day 1: 苏州 - 拙政园 → 苏州博物馆 → 平江路历史街区",
                "Day 2: 苏州 - 留园 → 虎丘 → 山塘街",
                "Day 3: 周庄古镇一日游",
                "Day 4: 杭州 - 西湖 → 灵隐寺",
                "Day 5: 杭州 - 西溪湿地 → 宋城"
            ],
            folkActivities: [
                "苏州评弹表演",
                "昆曲演出",
                "西湖龙井茶采摘",
                "水乡婚礼表演",
                "丝绸织造体验"
            ],
            contact: "旅游咨询热线：400-123-4567"
        }
    },
    {
        id: 2,
        name: "京韵文化",
        description: "京韵文化是北京地区的地域文化，以北京为中心，融合了宫廷文化和民间文化的特点。",
        location: "北京地区",
        intangible: "京剧、北京四合院、景泰蓝",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Beijing%20Forbidden%20City%20traditional%20architecture&image_size=landscape_16_9",
        intangibleItems: [
            {
                name: "京剧",
                description: "京剧是中国最具代表性的戏曲剧种之一，形成于清代乾隆年间。京剧以其独特的唱腔、表演和脸谱艺术而闻名，被誉为'国粹'。",
                inheritor: "传承人：梅葆玖，国家级非物质文化遗产京剧代表性传承人",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Peking%20Opera%20performance%20with%20colorful%20costumes&image_size=landscape_16_9"
            },
            {
                name: "北京四合院",
                description: "北京四合院是北京地区的传统民居建筑，以其独特的布局和建筑风格而闻名。四合院体现了中国传统的家庭观念和居住文化。",
                inheritor: "传承人：马炳坚，国家级非物质文化遗产北京四合院建筑技艺代表性传承人",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Beijing%20Siheyuan%20traditional%20courtyard%20house&image_size=landscape_16_9"
            },
            {
                name: "景泰蓝",
                description: "景泰蓝是北京地区的传统工艺美术品，以其独特的掐丝珐琅工艺而闻名。景泰蓝的历史可以追溯到元代。",
                inheritor: "传承人：张同禄，国家级非物质文化遗产景泰蓝制作技艺代表性传承人",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Cloisonne%20artifacts%20with%20intricate%20patterns&image_size=landscape_16_9"
            },
            {
                name: "北京烤鸭",
                description: "北京烤鸭是北京地区的传统名菜，以其皮脆肉嫩、味道鲜美而闻名。北京烤鸭的历史可以追溯到明代。",
                inheritor: "传承人：全聚德烤鸭技艺传承人",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Beijing%20roast%20duck%20traditional%20Chinese%20cuisine&image_size=landscape_16_9"
            },
            {
                name: "内画鼻烟壶",
                description: "内画鼻烟壶是北京地区的传统工艺美术品，以其在壶内绘制精美图案的技艺而闻名。内画鼻烟壶的历史可以追溯到清代。",
                inheritor: "传承人：王习三，国家级非物质文化遗产内画鼻烟壶代表性传承人",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Inside-painted%20snuff%20bottle%20traditional%20craftsmanship&image_size=landscape_16_9"
            }
        ],
        scenicSpots: [
            {
                name: "故宫",
                description: "故宫是中国明清两代的皇家宫殿，是世界上现存规模最大、保存最为完整的木质结构古建筑之一。",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Forbidden%20City%20Beijing%20imperial%20palace&image_size=landscape_16_9"
            },
            {
                name: "长城",
                description: "长城是中国古代的军事防御工程，是世界上最伟大的建筑之一。八达岭长城是长城的重要组成部分，也是最受欢迎的旅游景点之一。",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Great%20Wall%20of%20China%20mountainous%20landscape&image_size=landscape_16_9"
            },
            {
                name: "颐和园",
                description: "颐和园是中国清代的皇家园林，是世界上现存规模最大、保存最为完整的皇家园林之一。",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Summer%20Palace%20Beijing%20traditional%20garden&image_size=landscape_16_9"
            },
            {
                name: "天坛",
                description: "天坛是中国明清两代皇帝祭天的场所，是中国古代祭祀建筑的杰出代表。",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Temple%20of%20Heaven%20Beijing%20traditional%20architecture&image_size=landscape_16_9"
            },
            {
                name: "胡同",
                description: "胡同是北京地区的传统街巷，体现了北京的历史文化和生活方式。南锣鼓巷是北京最著名的胡同之一。",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Beijing%20hutong%20traditional%20alleys&image_size=landscape_16_9"
            }
        ],
        exhibitions: [
            {
                name: "中国国家博物馆",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=National%20Museum%20of%20China%20modern%20architecture&image_size=landscape_16_9",
                openTime: "9:00-17:00（16:00停止入场），周一闭馆",
                address: "北京市东城区东长安街16号",
                ticket: "免费",
                contact: "010-65116400"
            },
            {
                name: "故宫博物院",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Palace%20Museum%20Forbidden%20City%20Beijing&image_size=landscape_16_9",
                openTime: "8:30-17:00（16:00停止入场），周一闭馆",
                address: "北京市东城区景山前街4号",
                ticket: "60元（旺季），40元（淡季）",
                contact: "010-85007049"
            },
            {
                name: "北京工艺美术博物馆",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Beijing%20Arts%20and%20Crafts%20Museum&image_size=landscape_16_9",
                openTime: "9:00-17:00，周一闭馆",
                address: "北京市西城区复兴门内大街101号",
                ticket: "免费",
                contact: "010-66056910"
            }
        ],
        travelInfo: {
            bestTime: "春季（4-5月）和秋季（9-10月）是北京的最佳旅游时间，此时气候宜人，景色优美。",
            itinerary: [
                "Day 1: 故宫 → 景山公园 → 王府井",
                "Day 2: 八达岭长城 → 明十三陵",
                "Day 3: 颐和园 → 圆明园",
                "Day 4: 天坛 → 雍和宫 → 南锣鼓巷",
                "Day 5: 798艺术区 → 三里屯"
            ],
            folkActivities: [
                "京剧表演",
                "相声演出",
                "北京庙会",
                "传统手工艺体验",
                "胡同游"
            ],
            contact: "旅游咨询热线：400-123-4567"
        }
    },
    {
        id: 3,
        name: "关中文化",
        description: "关中文化是陕西关中地区的地域文化，以西安为代表，具有深厚的历史底蕴。",
        location: "陕西关中地区",
        intangible: "秦腔、关中剪纸、凤翔泥塑",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Xian%20Terracotta%20Warriors%20ancient%20Chinese%20history&image_size=landscape_16_9",
        intangibleItems: [
            {
                name: "秦腔",
                description: "秦腔是中国最古老的戏曲剧种之一，起源于陕西关中地区。秦腔以其高亢激昂的唱腔、粗犷豪放的表演风格而闻名。",
                inheritor: "传承人：李爱琴，国家级非物质文化遗产秦腔代表性传承人",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Qinqiang%20Opera%20performance%20traditional%20Chinese%20theater&image_size=landscape_16_9"
            },
            {
                name: "西安鼓乐",
                description: "西安鼓乐是流传于西安地区的传统音乐形式，起源于唐代。西安鼓乐以其丰富的曲目、严谨的结构和精湛的演奏技艺而闻名。",
                inheritor: "传承人：安志顺，国家级非物质文化遗产西安鼓乐代表性传承人",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Xian%20drum%20music%20traditional%20Chinese%20performance&image_size=landscape_16_9"
            },
            {
                name: "凤翔木版年画",
                description: "凤翔木版年画是陕西凤翔地区的传统民间艺术，起源于明代。凤翔木版年画以其鲜明的色彩、粗犷的线条和浓郁的乡土气息而闻名。",
                inheritor: "传承人：邰立平，国家级非物质文化遗产凤翔木版年画代表性传承人",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Fengxiang%20woodblock%20New%20Year%20paintings%20traditional%20art&image_size=landscape_16_9"
            },
            {
                name: "耀州窑陶瓷",
                description: "耀州窑陶瓷是陕西耀州地区的传统制瓷工艺，起源于唐代。耀州窑陶瓷以其精湛的工艺、优美的造型和独特的釉色而闻名。",
                inheritor: "传承人：孟树锋，国家级非物质文化遗产耀州窑陶瓷烧制技艺代表性传承人",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Yaozhou%20kiln%20ceramic%20pottery%20traditional%20craftsmanship&image_size=landscape_16_9"
            },
            {
                name: "华阴老腔",
                description: "华阴老腔是陕西华阴地区的传统民间戏曲，起源于明末清初。华阴老腔以其粗犷豪放的唱腔、独特的伴奏方式而闻名。",
                inheritor: "传承人：张喜民，国家级非物质文化遗产华阴老腔代表性传承人",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Huayin%20Laoqiang%20folk%20opera%20performance&image_size=landscape_16_9"
            }
        ],
        scenicSpots: [
            {
                name: "秦始皇兵马俑",
                description: "秦始皇兵马俑是中国古代大型陶俑群，位于陕西省西安市临潼区。兵马俑以其规模宏大、造型逼真而闻名，被誉为'世界第八大奇迹'。",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Terracotta%20Army%20Xian%20ancient%20history&image_size=landscape_16_9"
            },
            {
                name: "大雁塔",
                description: "大雁塔是西安市的标志性建筑，位于大慈恩寺内。大雁塔始建于唐代，是为了保存玄奘法师从天竺带回的佛经而建造的。",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Giant%20Wild%20Goose%20Pagoda%20Xian%20traditional%20architecture&image_size=landscape_16_9"
            },
            {
                name: "明城墙",
                description: "西安明城墙是中国现存最完整的古代城垣之一，始建于明代。明城墙以其宏大的规模、坚固的结构而闻名。",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Xian%20ancient%20city%20wall%20traditional%20architecture&image_size=landscape_16_9"
            },
            {
                name: "华清宫",
                description: "华清宫是唐代皇家园林，位于陕西省西安市临潼区。华清宫以其优美的自然风光、丰富的历史文化而闻名。",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Huaqing%20Palace%20Xian%20royal%20garden&image_size=landscape_16_9"
            },
            {
                name: "法门寺",
                description: "法门寺是陕西省扶风县的佛教圣地，始建于东汉。法门寺以其保存的佛指舍利而闻名于世。",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Famen%20Temple%20Buddhist%20site%20Xian&image_size=landscape_16_9"
            }
        ],
        exhibitions: [
            {
                name: "陕西历史博物馆",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Shaanxi%20History%20Museum%20modern%20architecture&image_size=landscape_16_9",
                openTime: "9:00-17:30（16:30停止入场），周一闭馆",
                address: "陕西省西安市雁塔区小寨东路91号",
                ticket: "免费",
                contact: "029-85269547"
            },
            {
                name: "秦始皇兵马俑博物馆",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Terracotta%20Army%20Museum%20Xian&image_size=landscape_16_9",
                openTime: "8:30-17:00",
                address: "陕西省西安市临潼区秦始皇陵以东1.5公里处",
                ticket: "120元",
                contact: "029-81399001"
            },
            {
                name: "西安博物院",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Xian%20Museum%20modern%20architecture&image_size=landscape_16_9",
                openTime: "9:00-17:00（16:00停止入场），周一闭馆",
                address: "陕西省西安市碑林区友谊西路72号",
                ticket: "免费",
                contact: "029-87803591"
            }
        ],
        travelInfo: {
            bestTime: "春季（3-5月）和秋季（9-11月）是关中地区的最佳旅游时间，此时气候宜人，景色优美。",
            itinerary: [
                "Day 1: 西安 - 秦始皇兵马俑 → 华清宫",
                "Day 2: 西安 - 大雁塔 → 陕西历史博物馆 → 大唐芙蓉园",
                "Day 3: 西安 - 明城墙 → 钟鼓楼 → 回民街",
                "Day 4: 宝鸡 - 法门寺 → 太白山",
                "Day 5: 咸阳 - 乾陵 → 汉阳陵"
            ],
            folkActivities: [
                "秦腔表演",
                "西安鼓乐演出",
                "凤翔木版年画制作体验",
                "社火表演",
                "传统面食制作体验"
            ],
            contact: "旅游咨询热线：400-123-4567"
        }
    },
    {
        id: 4,
        name: "巴蜀文化",
        description: "巴蜀文化是四川、重庆地区的地域文化，以成都、重庆为代表，具有热情、豪放的特点。",
        location: "四川、重庆等地",
        intangible: "川剧、蜀绣、成都漆器",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chengdu%20traditional%20teahouse%20with%20local%20culture&image_size=landscape_16_9",
        intangibleItems: [
            {
                name: "川剧",
                description: "川剧是四川地区的传统戏曲剧种，以其独特的唱腔、表演和变脸技巧而闻名。川剧融合了唱、做、念、打等艺术形式。",
                inheritor: "传承人：陈智林，国家级非物质文化遗产川剧代表性传承人",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Sichuan%20Opera%20performance%20with%20face-changing&image_size=landscape_16_9"
            },
            {
                name: "蜀绣",
                description: "蜀绣是四川地区的传统刺绣工艺，以其精细的针法、丰富的色彩和生动的图案而闻名。蜀绣的历史可以追溯到汉代。",
                inheritor: "传承人：郝淑萍，国家级非物质文化遗产蜀绣代表性传承人",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Sichuan%20embroidery%20intricate%20patterns%20traditional%20craftsmanship&image_size=landscape_16_9"
            },
            {
                name: "变脸",
                description: "变脸是川剧的独特表演技巧，演员在表演过程中快速变换脸谱，展现不同的人物性格和情绪。",
                inheritor: "传承人：王道正，国家级非物质文化遗产川剧变脸代表性传承人",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Sichuan%20Opera%20face-changing%20performance&image_size=landscape_16_9"
            },
            {
                name: "川菜",
                description: "川菜是中国四大菜系之一，以其麻辣鲜香的特点著称。川菜注重调味，善于运用辣椒、花椒等调料。",
                inheritor: "传承人：史正良，川菜代表性传承人",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Sichuan%20cuisine%20spicy%20food%20traditional%20dishes&image_size=landscape_16_9"
            },
            {
                name: "成都漆器",
                description: "成都漆器是四川成都地区的传统工艺美术品，以其精湛的工艺、优美的造型和丰富的色彩而闻名。",
                inheritor: "传承人：尹利萍，国家级非物质文化遗产成都漆器髹饰技艺代表性传承人",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chengdu%20lacquer%20ware%20traditional%20craftsmanship&image_size=landscape_16_9"
            }
        ],
        scenicSpots: [
            {
                name: "都江堰",
                description: "都江堰是中国古代著名的水利工程，位于四川省成都市都江堰市。都江堰以其巧妙的设计、悠久的历史而闻名。",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Dujiangyan%20water%20conservancy%20project%20ancient%20engineering&image_size=landscape_16_9"
            },
            {
                name: "乐山大佛",
                description: "乐山大佛是世界上最大的石刻佛像，位于四川省乐山市。乐山大佛以其宏伟的规模、精湛的雕刻技艺而闻名。",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Leshan%20Giant%20Buddha%20world%20largest%20stone%20buddha&image_size=landscape_16_9"
            },
            {
                name: "峨眉山",
                description: "峨眉山是中国四大佛教名山之一，位于四川省乐山市。峨眉山以其秀丽的自然风光、丰富的佛教文化而闻名。",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Mount%20Emei%20Buddhist%20mountain%20scenic%20landscape&image_size=landscape_16_9"
            },
            {
                name: "九寨沟",
                description: "九寨沟是中国著名的风景名胜区，位于四川省阿坝藏族羌族自治州。九寨沟以其独特的钙化湖泊、瀑布和多彩的森林而闻名。",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Jiuzhaigou%20colorful%20lakes%20scenic%20landscape&image_size=landscape_16_9"
            },
            {
                name: "重庆洪崖洞",
                description: "洪崖洞是重庆市的著名景点，位于渝中区。洪崖洞以其独特的吊脚楼建筑、美丽的夜景而闻名。",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chongqing%20Hongyadong%20night%20view%20traditional%20architecture&image_size=landscape_16_9"
            }
        ],
        exhibitions: [
            {
                name: "四川博物院",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Sichuan%20Museum%20modern%20architecture&image_size=landscape_16_9",
                openTime: "9:00-17:00（16:30停止入场），周一闭馆",
                address: "四川省成都市青羊区浣花南路251号",
                ticket: "免费",
                contact: "028-65521567"
            },
            {
                name: "成都博物馆",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chengdu%20Museum%20modern%20architecture&image_size=landscape_16_9",
                openTime: "9:00-21:00（20:30停止入场），周一闭馆",
                address: "四川省成都市青羊区小河街1号",
                ticket: "免费",
                contact: "028-62915593"
            },
            {
                name: "重庆中国三峡博物馆",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Three%20Gorges%20Museum%20Chongqing&image_size=landscape_16_9",
                openTime: "9:00-17:00（16:30停止入场），周一闭馆",
                address: "重庆市渝中区人民路236号",
                ticket: "免费",
                contact: "023-63679066"
            }
        ],
        travelInfo: {
            bestTime: "春季（3-5月）和秋季（9-11月）是巴蜀地区的最佳旅游时间，此时气候宜人，景色优美。",
            itinerary: [
                "Day 1: 成都 - 都江堰 → 青城山",
                "Day 2: 成都 - 武侯祠 → 锦里 → 宽窄巷子",
                "Day 3: 乐山 - 乐山大佛 → 峨眉山",
                "Day 4: 九寨沟一日游",
                "Day 5: 重庆 - 洪崖洞 → 解放碑 → 长江索道"
            ],
            folkActivities: [
                "川剧变脸表演",
                "蜀绣制作体验",
                "茶艺表演",
                "火锅文化体验",
                "彝族火把节"
            ],
            contact: "旅游咨询热线：400-123-4567"
        }
    },
    {
        id: 5,
        name: "岭南文化",
        description: "岭南文化是中国南方珠江流域一带的地域文化，包括广东、广西、海南等地。",
        location: "广东、广西、海南等地",
        intangible: "粤剧、广彩、醒狮",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Guangzhou%20Canton%20Tower%20modern%20city%20with%20traditional%20elements&image_size=landscape_16_9",
        intangibleItems: [
            {
                name: "粤剧",
                description: "粤剧是岭南地区最具代表性的戏曲剧种，流行于广东、广西、香港、澳门等地。粤剧融合了唱、做、念、打等艺术形式，以其独特的唱腔和表演风格著称。",
                inheritor: "传承人：红线女，国家级非物质文化遗产粤剧代表性传承人",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Cantonese%20Opera%20performance%20with%20traditional%20costumes&image_size=landscape_16_9"
            },
            {
                name: "醒狮",
                description: "醒狮是岭南地区的传统民间舞蹈，通常在喜庆节日或重要场合表演。醒狮表演融合了武术、舞蹈和音乐，象征着吉祥如意、驱邪避灾。",
                inheritor: "传承人：黄飞鸿，岭南醒狮代表性传承人",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Traditional%20Chinese%20lion%20dance%20performance&image_size=landscape_16_9"
            },
            {
                name: "广绣",
                description: "广绣是岭南地区的传统刺绣工艺，以其精细的针法、鲜艳的色彩和丰富的图案著称。广绣作品题材广泛，包括花鸟、山水、人物等。",
                inheritor: "传承人：陈少芳，国家级非物质文化遗产广绣代表性传承人",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Canton%20embroidery%20intricate%20patterns%20traditional%20craftsmanship&image_size=landscape_16_9"
            },
            {
                name: "粤菜",
                description: "粤菜是中国四大菜系之一，以其鲜、嫩、爽、滑的特点著称。粤菜注重食材的原味，烹饪方法多样，包括蒸、炒、煎、炸等。",
                inheritor: "传承人：杨贯一，粤菜代表性传承人",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Cantonese%20cuisine%20delicious%20traditional%20dishes&image_size=landscape_16_9"
            },
            {
                name: "龙舟竞渡",
                description: "龙舟竞渡是岭南地区的传统民俗活动，通常在端午节举行。龙舟竞渡象征着驱邪避灾、祈求平安。",
                inheritor: "传承人：各地区龙舟队",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Traditional%20Chinese%20dragon%20boat%20race&image_size=landscape_16_9"
            }
        ],
        scenicSpots: [
            {
                name: "广州塔",
                description: "广州塔是广州市的标志性建筑，高600米，是中国第一高塔。塔上设有观光平台、旋转餐厅等设施，游客可以俯瞰广州市区的美景。",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Canton%20Tower%20Guangzhou%20night%20view&image_size=landscape_16_9"
            },
            {
                name: "开平碉楼",
                description: "开平碉楼是广东省开平市的特色建筑，集防卫、居住于一体，融合了中西建筑风格。开平碉楼群已被列入世界文化遗产名录。",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Kaiping%20Diaolou%20watchtowers%20traditional%20architecture&image_size=landscape_16_9"
            },
            {
                name: "佛山祖庙",
                description: "佛山祖庙是佛山市的重要文化景点，始建于北宋元丰年间，是供奉北帝的道教庙宇。祖庙内保存了大量的历史文物和艺术品。",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Foshan%20Ancestor%20Temple%20traditional%20architecture&image_size=landscape_16_9"
            },
            {
                name: "丹霞山",
                description: "丹霞山是广东省韶关市的著名风景名胜区，以其独特的丹霞地貌而闻名。丹霞山已被列入世界自然遗产名录。",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Danxia%20Mountain%20red%20landscape%20natural%20scenery&image_size=landscape_16_9"
            },
            {
                name: "七星岩",
                description: "七星岩是广东省肇庆市的著名风景名胜区，以其独特的喀斯特地貌和优美的湖光山色而闻名。",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Seven%20Star%20Crags%20肇庆%20喀斯特地貌&image_size=landscape_16_9"
            }
        ],
        exhibitions: [
            {
                name: "广东省博物馆",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Guangdong%20Museum%20modern%20architecture&image_size=landscape_16_9",
                openTime: "9:00-17:00（16:00停止入场），周一闭馆",
                address: "广东省广州市天河区珠江新城冼村路2号",
                ticket: "免费",
                contact: "020-38046886"
            },
            {
                name: "广州艺术博物院",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Guangzhou%20Art%20Museum%20modern%20architecture&image_size=landscape_16_9",
                openTime: "9:00-17:00（16:30停止入场），周一闭馆",
                address: "广东省广州市越秀区麓湖路13号",
                ticket: "免费",
                contact: "020-83659337"
            },
            {
                name: "开平碉楼文化展示中心",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Kaiping%20Diaolou%20cultural%20exhibition%20center&image_size=landscape_16_9",
                openTime: "9:00-17:30",
                address: "广东省江门市开平市塘口镇自力村",
                ticket: "联票180元",
                contact: "0750-2679788"
            }
        ],
        travelInfo: {
            bestTime: "秋季（9-11月）和冬季（12-2月）是岭南地区的最佳旅游时间，此时气候宜人，适合户外活动。",
            itinerary: [
                "Day 1: 广州 - 广州塔 → 陈家祠 → 沙面岛",
                "Day 2: 广州 - 白云山 → 黄埔古港",
                "Day 3: 佛山 - 祖庙 → 南风古灶",
                "Day 4: 开平 - 开平碉楼群",
                "Day 5: 珠海 - 情侣路 → 横琴岛"
            ],
            folkActivities: [
                "醒狮表演",
                "粤剧演出",
                "龙舟竞渡",
                "庙会活动",
                "传统手工艺体验"
            ],
            contact: "旅游咨询热线：400-123-4567"
        }
    },
    {
        id: 6,
        name: "闽南文化",
        description: "闽南文化是福建南部地区的地域文化，以厦门、泉州为代表，具有海洋性特征。",
        location: "福建南部地区",
        intangible: "南音、歌仔戏、惠安女服饰",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Xiamen%20coastal%20village%20traditional%20fishing%20culture&image_size=landscape_16_9",
        intangibleItems: [
            {
                name: "南音",
                description: "南音是闽南地区的传统音乐形式，起源于唐代。南音以其优美的旋律、丰富的曲目和独特的演唱风格而闻名。",
                inheritor: "传承人：苏统谋，国家级非物质文化遗产南音代表性传承人",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Nan%20Yin%20traditional%20music%20performance&image_size=landscape_16_9"
            },
            {
                name: "木偶戏",
                description: "木偶戏是闽南地区的传统戏剧形式，以其精湛的木偶操控技艺、生动的表演而闻名。",
                inheritor: "传承人：黄奕缺，国家级非物质文化遗产木偶戏代表性传承人",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Fujian%20puppet%20show%20traditional%20performance&image_size=landscape_16_9"
            },
            {
                name: "惠安女服饰",
                description: "惠安女服饰是福建惠安地区的传统服饰，以其独特的款式、鲜艳的色彩而闻名。惠安女服饰体现了当地的海洋文化和传统习俗。",
                inheritor: "传承人：黄素梅，国家级非物质文化遗产惠安女服饰代表性传承人",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Hui%20An%20women%20traditional%20clothing%20Fujian&image_size=landscape_16_9"
            },
            {
                name: "铁观音制作技艺",
                description: "铁观音制作技艺是福建安溪地区的传统制茶工艺，以其独特的制作流程、精湛的技艺而闻名。",
                inheritor: "传承人：魏月德，国家级非物质文化遗产铁观音制作技艺代表性传承人",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Tieguanyin%20tea%20making%20traditional%20craftsmanship&image_size=landscape_16_9"
            },
            {
                name: "剪纸",
                description: "闽南剪纸是福建南部地区的传统民间艺术，以其精细的刀法、丰富的图案而闻名。",
                inheritor: "传承人：高少苹，国家级非物质文化遗产剪纸代表性传承人",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Fujian%20paper%20cutting%20traditional%20folk%20art&image_size=landscape_16_9"
            }
        ],
        scenicSpots: [
            {
                name: "鼓浪屿",
                description: "鼓浪屿是厦门市的著名风景名胜区，以其独特的建筑风格、优美的自然风光而闻名。鼓浪屿已被列入世界文化遗产名录。",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Gulangyu%20Island%20Xiamen%20coastal%20scenery&image_size=landscape_16_9"
            },
            {
                name: "开元寺",
                description: "开元寺是泉州市的重要佛教寺庙，始建于唐代。开元寺以其宏伟的建筑、丰富的历史文物而闻名。",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Kaiyuan%20Temple%20Quanzhou%20Buddhist%20architecture&image_size=landscape_16_9"
            },
            {
                name: "土楼",
                description: "土楼是福建南部地区的传统民居建筑，以其独特的圆形或方形结构、坚固的防御功能而闻名。土楼已被列入世界文化遗产名录。",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Fujian%20Tulou%20round%20traditional%20architecture&image_size=landscape_16_9"
            },
            {
                name: "清源山",
                description: "清源山是泉州市的著名风景名胜区，以其秀丽的自然风光、丰富的历史文化而闻名。",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Qingyuan%20Mountain%20Quanzhou%20scenic%20landscape&image_size=landscape_16_9"
            },
            {
                name: "崇武古城",
                description: "崇武古城是福建省惠安县的著名景点，是中国现存最完整的明代海防城堡之一。",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chongwu%20Ancient%20City%20coastal%20fortress&image_size=landscape_16_9"
            }
        ],
        exhibitions: [
            {
                name: "福建博物院",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Fujian%20Museum%20modern%20architecture&image_size=landscape_16_9",
                openTime: "9:00-17:00（16:30停止入场），周一闭馆",
                address: "福建省福州市鼓楼区湖头街96号",
                ticket: "免费",
                contact: "0591-87508601"
            },
            {
                name: "泉州海外交通史博物馆",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Quanzhou%20Maritime%20Museum%20traditional%20architecture&image_size=landscape_16_9",
                openTime: "9:00-17:00（16:30停止入场），周一闭馆",
                address: "福建省泉州市丰泽区东湖街425号",
                ticket: "免费",
                contact: "0595-22785040"
            },
            {
                name: "厦门博物馆",
                image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Xiamen%20Museum%20modern%20architecture&image_size=landscape_16_9",
                openTime: "9:00-17:00（16:30停止入场），周一闭馆",
                address: "福建省厦门市思明区体育路95号",
                ticket: "免费",
                contact: "0592-5371600"
            }
        ],
        travelInfo: {
            bestTime: "春季（3-5月）和秋季（9-11月）是闽南地区的最佳旅游时间，此时气候宜人，景色优美。",
            itinerary: [
                "Day 1: 厦门 - 鼓浪屿 → 中山路",
                "Day 2: 厦门 - 南普陀寺 → 厦门大学 → 环岛路",
                "Day 3: 泉州 - 开元寺 → 清源山 → 泉州古城",
                "Day 4: 漳州 - 土楼群一日游",
                "Day 5: 惠安 - 崇武古城 → 惠安女民俗村"
            ],
            folkActivities: [
                "南音表演",
                "木偶戏演出",
                "惠安女服饰展示",
                "茶文化体验",
                "海上丝绸之路文化活动"
            ],
            contact: "旅游咨询热线：400-123-4567"
        }
    }
];

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 初始化地图交互
    initMap();
    
    // 加载文化列表
    loadDestinations();
    
    // 加载文化详情
    loadDestinationDetail();
    
    // 加载非遗展馆
    loadExhibitions();
    
    // 加载旅游线路
    loadTravelInfo();
});

// 初始化地图交互
function initMap() {
    const regions = document.querySelectorAll('.culture-region');
    
    regions.forEach(region => {
        region.addEventListener('click', function() {
            const cultureName = this.getAttribute('data-culture');
            // 跳转到文化详情页面
            window.location.href = `destination.html?culture=${encodeURIComponent(cultureName)}`;
        });
    });
}

// 加载文化列表
function loadDestinations() {
    const container = document.getElementById('destinationsContainer');
    if (!container) return;
    
    container.innerHTML = '';
    
    cultureData.forEach(culture => {
        const card = document.createElement('div');
        card.className = 'destination-card';
        
        card.innerHTML = `
            <img src="${culture.image}" alt="${culture.name}">
            <div class="card-content">
                <h3>${culture.name}</h3>
                <p><strong>地点：</strong>${culture.location}</p>
                <p>${culture.description}</p>
                <p class="非遗文化"><strong>非遗文化：</strong>${culture.intangible}</p>
                <button class="detail-btn" onclick="viewDestination('${culture.name}')">请点击查看详情</button>
            </div>
        `;
        
        container.appendChild(card);
    });
}

// 查看文化详情
function viewDestination(cultureName) {
    window.location.href = `destination.html?culture=${encodeURIComponent(cultureName)}`;
}

// 加载文化详情
function loadDestinationDetail() {
    const container = document.getElementById('destinationDetail');
    if (!container) return;
    
    // 获取URL参数
    const urlParams = new URLSearchParams(window.location.search);
    const cultureName = urlParams.get('culture') || '岭南文化';
    
    // 查找对应文化数据
    const culture = cultureData.find(c => c.name === cultureName);
    if (!culture) return;
    
    // 动态生成详情内容
    container.innerHTML = `
        <h2>${culture.name}</h2>
        
        <div class="culture-intro">
            <p>${culture.description}</p>
            <p><strong>地点：</strong>${culture.location}</p>
        </div>
        
        <div class="intangible-culture">
            <h3>代表性非遗文化</h3>
            ${culture.intangibleItems.map(item => `
                <div class="intangible-item">
                    <img src="${item.image}" alt="${item.name}">
                    <div class="item-content">
                        <h4>${item.name}</h4>
                        <p>${item.description}</p>
                        <p class="inheritor">${item.inheritor}</p>
                    </div>
                </div>
            `).join('')}
        </div>
        
        <div class="scenic-spots">
            <h3>代表特色景点</h3>
            ${culture.scenicSpots.map(spot => `
                <div class="spot-item">
                    <img src="${spot.image}" alt="${spot.name}">
                    <div class="item-content">
                        <h4>${spot.name}</h4>
                        <p>${spot.description}</p>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

// 加载非遗展馆
function loadExhibitions() {
    const container = document.getElementById('exhibitionContainer');
    if (!container) return;
    
    container.innerHTML = '';
    
    cultureData.forEach(culture => {
        culture.exhibitions.forEach(exhibition => {
            const card = document.createElement('div');
            card.className = 'exhibition-card';
            
            card.innerHTML = `
                <img src="${exhibition.image}" alt="${exhibition.name}">
                <div class="card-content">
                    <h3>${exhibition.name}</h3>
                    <h4>${culture.name}</h4>
                    <div class="info-item">
                        <span class="info-label">开放时间：</span>
                        <span>${exhibition.openTime}</span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">地址：</span>
                        <span>${exhibition.address}</span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">门票：</span>
                        <span>${exhibition.ticket}</span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">联系方式：</span>
                        <span>${exhibition.contact}</span>
                    </div>
                </div>
            `;
            
            container.appendChild(card);
        });
    });
}

// 加载旅游线路
function loadTravelInfo() {
    const container = document.getElementById('travelContainer');
    if (!container) return;
    
    container.innerHTML = '';
    
    cultureData.forEach(culture => {
        const card = document.createElement('div');
        card.className = 'travel-card';
        
        card.innerHTML = `
            <img src="${culture.image}" alt="${culture.name}">
            <div class="card-content">
                <h3>${culture.name}旅游攻略</h3>
                
                <div class="best-time">
                    <h4>最佳旅游时间</h4>
                    <p>${culture.travelInfo.bestTime}</p>
                </div>
                
                <div class="itinerary">
                    <h4>行程安排</h4>
                    ${culture.travelInfo.itinerary.map((item, index) => `
                        <p class="itinerary-day">${item}</p>
                    `).join('')}
                </div>
                
                <div class="folk-activities">
                    <h4>特色民俗活动</h4>
                    <ul>
                        ${culture.travelInfo.folkActivities.map(activity => `
                            <li>${activity}</li>
                        `).join('')}
                    </ul>
                </div>
                
                <div class="contact-info">
                    <h4>旅游咨询</h4>
                    <p>${culture.travelInfo.contact}</p>
                </div>
            </div>
        `;
        
        container.appendChild(card);
    });
}