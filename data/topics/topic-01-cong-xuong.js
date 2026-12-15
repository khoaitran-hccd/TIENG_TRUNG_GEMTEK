window.COURSE_TOPICS = window.COURSE_TOPICS || {};

window.COURSE_TOPICS["topic-01"] = {
  id: "topic-01",
  title: "Tiếng Trung Giao Tiếp Công Xưởng (97)",
  description: "Lộ trình 6 buổi từ nền tảng phát âm Pinyin đến giao tiếp thực chiến trong nhà máy sản xuất & chuyền SMT.",
  sessions: [
    // =========================================================================
    // BUỔI 1 - 2
    // =========================================================================
    {
      id: "s1-2",
      badge: "Buổi 1–2",
      title: "Nền tảng Phát âm, Pinyin & Khẩu lệnh cơ bản",
      objective: "Nắm vững Thanh mẫu, Vận mẫu, 4 thanh điệu, quy tắc biến điệu và gần 50 từ vựng/khẩu lệnh cốt lõi trên chuyền.",
      blocks: [
        {
          type: "phonetics_grouped",
          title: "Bảng Thanh Mẫu",
          desc: "Gom theo vị trí phát âm — bấm vào TỪNG ÂM để nghe riêng cách đọc.",
          groups: [
            {
              name: "Âm môi & môi răng",
              sounds: [
                { sound: "b", ex: "bā", zh: "八" },
                { sound: "p", ex: "pà", zh: "怕" },
                { sound: "m", ex: "mā", zh: "妈" },
                { sound: "f", ex: "fā", zh: "发" },
                { sound: "w", ex: "wǒ", zh: "我" }
              ]
            },
            {
              name: "Đầu lưỡi trước (thẳng lưỡi)",
              sounds: [
                { sound: "z", ex: "zuò", zh: "做" },
                { sound: "c", ex: "cuò", zh: "错" },
                { sound: "s", ex: "suǒ", zh: "所" }
              ]
            },
            {
              name: "Đầu lưỡi giữa",
              sounds: [
                { sound: "d", ex: "dà", zh: "大" },
                { sound: "t", ex: "tā", zh: "他" },
                { sound: "n", ex: "ná", zh: "拿" },
                { sound: "l", ex: "lā", zh: "拉" }
              ]
            },
            {
              name: "Đầu lưỡi sau (uốn lưỡi)",
              sounds: [
                { sound: "zh", ex: "zhè", zh: "这" },
                { sound: "ch", ex: "chē", zh: "车" },
                { sound: "sh", ex: "shì", zh: "是" },
                { sound: "r", ex: "rè", zh: "热" }
              ]
            },
            {
              name: "Âm mặt lưỡi",
              sounds: [
                { sound: "j", ex: "jī", zh: "机" },
                { sound: "q", ex: "qī", zh: "七" },
                { sound: "x", ex: "xī", zh: "西" }
              ]
            },
            {
              name: "Âm cuống lưỡi",
              sounds: [
                { sound: "g", ex: "gè", zh: "个" },
                { sound: "k", ex: "kě", zh: "可" },
                { sound: "h", ex: "hé", zh: "和" },
                { sound: "y", ex: "yī", zh: "一" }
              ]
            }
          ]
        },
        {
          type: "tones",
          title: "Bốn Thanh Điệu",
          desc: "Quan sát đường đi cao độ (1→5) và bấm từng âm tiết để phân biệt thanh điệu.",
          tones: [
            { num: 1, name: "Thanh 1 (ˉ)", desc: "Cao & ngang (55)", ex: "mā", zh: "妈" },
            { num: 2, name: "Thanh 2 (ˊ)", desc: "Đi lên dứt khoát (35)", ex: "má", zh: "麻" },
            { num: 3, name: "Thanh 3 (ˇ)", desc: "Trầm xuống rồi lên (214)", ex: "mǎ", zh: "马" },
            { num: 4, name: "Thanh 4 (ˋ)", desc: "Rơi mạnh từ cao xuống (51)", ex: "mà", zh: "骂" }
          ],
          drills: [
            { py: "yī", zh: "一" }, { py: "yí", zh: "移" }, { py: "yǐ", zh: "椅" }, { py: "yì", zh: "意" },
            { py: "dā", zh: "搭" }, { py: "dá", zh: "达" }, { py: "dǎ", zh: "打" }, { py: "dà", zh: "大" },
            { py: "bā", zh: "八" }, { py: "bá", zh: "拔" }, { py: "bǎ", zh: "把" }, { py: "bà", zh: "爸" }
          ]
        },
        {
          type: "phonetics_grouped",
          title: "Bảng Vận Mẫu",
          desc: "Bấm vào TỪNG VẬN MẪU để nghe cách đọc chuẩn.",
          groups: [
            {
              name: "Vận mẫu đơn (6 âm)",
              sounds: [
                { sound: "a", ex: "ba", zh: "吧" },
                { sound: "o", ex: "wo", zh: "我" },
                { sound: "e", ex: "de", zh: "的" },
                { sound: "i", ex: "mi", zh: "米" },
                { sound: "u", ex: "wu", zh: "五" },
                { sound: "ü", ex: "lü", zh: "绿" }
              ]
            },
            {
              name: "Vận mẫu kép (chính)",
              sounds: [
                { sound: "ai", ex: "lái", zh: "来" },
                { sound: "ei", ex: "běi", zh: "北" },
                { sound: "ao", ex: "bào", zh: "报" },
                { sound: "ou", ex: "zǒu", zh: "走" },
                { sound: "ia", ex: "jiā", zh: "家" },
                { sound: "ie", ex: "tiě", zh: "铁" },
                { sound: "iao", ex: "xiǎo", zh: "小" },
                { sound: "iu", ex: "qiú", zh: "球" },
                { sound: "ua", ex: "huā", zh: "花" },
                { sound: "uo", ex: "huó", zh: "活" },
                { sound: "uai", ex: "guài", zh: "怪" },
                { sound: "ui", ex: "huí", zh: "回" },
                { sound: "üe", ex: "yuè", zh: "月" }
              ]
            },
            {
              name: "Vận mẫu mũi (n / ng)",
              sounds: [
                { sound: "an", ex: "àn", zh: "按" },
                { sound: "en", ex: "mén", zh: "门" },
                { sound: "ang", ex: "dāng", zh: "当" },
                { sound: "eng", ex: "téng", zh: "疼" },
                { sound: "ong", ex: "dōng", zh: "东" },
                { sound: "ian", ex: "jiān", zh: "间" },
                { sound: "in", ex: "jīn", zh: "今" },
                { sound: "iang", ex: "jiāng", zh: "江" },
                { sound: "ing", ex: "tīng", zh: "听" },
                { sound: "iong", ex: "xióng", zh: "雄" },
                { sound: "uan", ex: "guān", zh: "关" },
                { sound: "un", ex: "hūn", zh: "婚" },
                { sound: "uang", ex: "guāng", zh: "光" },
                { sound: "üan", ex: "quán", zh: "权" },
                { sound: "ün", ex: "jùn", zh: "俊" }
              ]
            }
          ]
        },
        {
          type: "rules",
          title: "Quy tắc Biến điệu",
          items: [
            {
              title: "Biến điệu Thanh 3",
              summary: "Khi hai âm tiết mang Thanh 3 liền nhau, âm tiết thứ nhất đọc thành Thanh 2.",
              examples: [
                { zh: "你好", py: "nǐ hǎo → ní hǎo", vi: "Xin chào" },
                { zh: "可以", py: "kě yǐ → ké yǐ", vi: "Có thể" },
                { zh: "五百", py: "wǔ bǎi → wú bǎi", vi: "Năm trăm" }
              ]
            },
            {
              title: "Biến điệu của 不 (bù - Không)",
              summary: "Đứng trước Thanh 4 đổi thành Thanh 2 (bú). Giữ nguyên (bù) trước Thanh 1, 2, 3.",
              examples: [
                { zh: "不是", py: "bù + shì → bú shì", vi: "Không phải" },
                { zh: "不行", py: "bù xíng", vi: "Không được" }
              ]
            },
            {
              title: "Biến điệu của 一 (yī - Một)",
              summary: "Trước Thanh 4 đổi thành (yí); trước Thanh 1, 2, 3 đổi thành (yì). Đếm số giữ nguyên (yī).",
              examples: [
                { zh: "一样", py: "yī + yàng → yí yàng", vi: "Giống nhau" },
                { zh: "一天", py: "yī + tiān → yì tiān", vi: "Một ngày" }
              ]
            }
          ]
        },
        {
          type: "vocab",
          title: "Từ vựng theo Vận mẫu",
          desc: "Luyện phát âm chuẩn các vận mẫu qua từ vựng thực tế dùng ngay trên chuyền.",
          items: [
            { zh: "拉", py: "lā", vi: "Kéo", note: "Vận mẫu a" },
            { zh: "打", py: "dǎ", vi: "Đóng gói, dập, đánh", note: "Vận mẫu a" },
            { zh: "马达", py: "mǎdá", vi: "Mô-tơ, động cơ máy", note: "Vận mẫu a" },
            { zh: "卡", py: "kǎ", vi: "Thẻ, bị kẹt", note: "Vận mẫu a" },
            { zh: "台", py: "tái", vi: "Cái, chiếc (máy móc)", note: "Vận mẫu ai" },
            { zh: "拆", py: "chāi", vi: "Tháo, dỡ", note: "Vận mẫu ai" },
            { zh: "排", py: "pái", vi: "Sắp xếp, bố trí", note: "Vận mẫu ai" },
            { zh: "材料", py: "cáiliào", vi: "Nguyên vật liệu", note: "Vận mẫu ai" },
            { zh: "包", py: "bāo", vi: "Đóng gói, bao bì", note: "Vận mẫu ao" },
            { zh: "报废", py: "bàofèi", vi: "Báo phế, hàng hỏng bỏ đi", note: "Vận mẫu ao" },
            { zh: "刀", py: "dāo", vi: "Dao", note: "Vận mẫu ao" },
            { zh: "好", py: "hǎo", vi: "Tốt, đạt chuẩn (OK)", note: "Vận mẫu ao" },
            { zh: "班", py: "bān", vi: "Ca làm việc, tổ sản xuất", note: "Vận mẫu an" },
            { zh: "单", py: "dān", vi: "Đơn, phiếu", note: "Vận mẫu an" },
            { zh: "干", py: "gàn", vi: "Làm", note: "Vận mẫu an" },
            { zh: "产", py: "chǎn", vi: "Sản xuất, sản lượng", note: "Vận mẫu an" },
            { zh: "厂", py: "chǎng", vi: "Nhà máy, công xưởng", note: "Vận mẫu ang" },
            { zh: "仓", py: "cāng", vi: "Kho bãi nguyên liệu", note: "Vận mẫu ang" },
            { zh: "帮", py: "bāng", vi: "Giúp đỡ, hỗ trợ chuyền", note: "Vận mẫu ang" },
            { zh: "忙", py: "máng", vi: "Bận rộn, hàng gấp", note: "Vận mẫu ang" },
            { zh: "模", py: "mó", vi: "Khuôn mẫu", note: "Vận mẫu o" },
            { zh: "破", py: "pò", vi: "Rách, vỡ, hỏng", note: "Vận mẫu o" },
            { zh: "手", py: "shǒu", vi: "Tay, thao tác", note: "Vận mẫu ou" },
            { zh: "工", py: "gōng", vi: "Công nhân / Công việc", note: "Vận mẫu ong" },
            { zh: "送", py: "sòng", vi: "Giao", note: "Vận mẫu ong" },
            { zh: "测", py: "cè", vi: "Đo lường, test", note: "Vận mẫu e" },
            { zh: "废", py: "fèi", vi: "Phế phẩm", note: "Vận mẫu ei" },
            { zh: "机", py: "jī", vi: "Máy móc", note: "Vận mẫu i" },
            { zh: "批", py: "pī", vi: "Lô hàng", note: "Vận mẫu i" },
            { zh: "料", py: "liào", vi: "Nguyên liệu, vật tư", note: "Vận mẫu iao" },
            { zh: "标", py: "biāo", vi: "Tem, nhãn mác, tiêu chuẩn", note: "Vận mẫu iao" },
            { zh: "修", py: "xiū", vi: "Sửa chữa (hàng lỗi, máy)", note: "Vận mẫu iu" },
            { zh: "线", py: "xiàn", vi: "Chuyền sản xuất, dây chuyền", note: "Vận mẫu ian" },
            { zh: "检", py: "jiǎn", vi: "Kiểm tra", note: "Vận mẫu ian" },
            { zh: "品", py: "pǐn", vi: "Sản phẩm, phẩm chất", note: "Vận mẫu in" },
            { zh: "箱", py: "xiāng", vi: "Thùng carton, hộp đóng gói", note: "Vận mẫu iang" },
            { zh: "停", py: "tíng", vi: "Dừng", note: "Vận mẫu ing" },
            { zh: "库", py: "kù", vi: "Kho bãi", note: "Vận mẫu u" },
            { zh: "刷", py: "shuā", vi: "Quẹt thẻ", note: "Vận mẫu ua" },
            { zh: "坏", py: "huài", vi: "Hỏng hóc", note: "Vận mẫu uai" },
            { zh: "换", py: "huàn", vi: "Đổi mã hàng", note: "Vận mẫu uan" },
            { zh: "装", py: "zhuāng", vi: "Đóng thùng", note: "Vận mẫu uang" },
            { zh: "缺", py: "quē", vi: "Thiếu liệu", note: "Vận mẫu üe" },
            { zh: "运", py: "yùn", vi: "Vận chuyển", note: "Vận mẫu ün" }
          ]
        },
        {
          type: "vocab",
          title: "Số đếm & Đại từ xưng hô",
          desc: "Lưu ý: số 1 đọc là yāo khi đọc mã liệu/số điện thoại; số 2 dùng liǎng khi đi với lượng từ (2 cái = 两个 liǎng gè).",
          items: [
            { zh: "零", py: "líng", vi: "Số 0" },
            { zh: "一", py: "yī / yāo", vi: "Số 1 (đọc yāo khi đọc mã)" },
            { zh: "二 / 两", py: "èr / liǎng", vi: "Số 2 (liǎng đi với lượng từ)" },
            { zh: "十", py: "shí", vi: "Số 10" },
            { zh: "百", py: "bǎi", vi: "Hàng trăm (250 cái: 二百五十个)" },
            { zh: "千", py: "qiān", vi: "Hàng nghìn (1,200 thùng: 一千二百箱)" },
            { zh: "我 / 你 / 您", py: "wǒ / nǐ / nín", vi: "Tôi / Bạn / Ngài (kính trọng)" },
            { zh: "我们 / 大家", py: "wǒmen / dàjiā", vi: "Chúng tôi / Mọi người" },
            { zh: "这儿 / 那儿", py: "zhèr / nàr", vi: "Ở đây / Ở đó" }
          ]
        },
        {
          type: "sentences",
          title: "Khẩu lệnh & Phản hồi",
          items: [
            { zh: "快一点！", py: "Kuài yìdiǎn!", vi: "Nhanh lên!" },
            { zh: "慢一点！", py: "Màn yìdiǎn!", vi: "Chậm lại một chút!" },
            { zh: "等一下！", py: "Děng yíxià!", vi: "Đợi một chút!" },
            { zh: "过来一下！", py: "Guòlái yíxià!", vi: "Qua đây một chút!" },
            { zh: "先不要动！", py: "Xiān bú yào dòng!", vi: "Trước tiên đừng di chuyển!" },
            { zh: "听我安排！", py: "Tīng wǒ ānpái!", vi: "Nghe theo sự sắp xếp của tôi!" },
            { zh: "明白了吗？", py: "Míngbai le ma?", vi: "Đã hiểu chưa?" },
            { zh: "知道了！没问题！", py: "Zhīdào le! Méi wèntí!", vi: "Biết rồi! Không vấn đề gì!" },
            { zh: "我马上处理。", py: "Wǒ mǎshàng chǔlǐ.", vi: "Tôi xử lý ngay." },
            { zh: "请再说一次。", py: "Qǐng zài shuō yí cì.", vi: "Hãy nói lại một lần nữa." },
            { zh: "请说慢一点。", py: "Qǐng shuō màn yìdiǎn.", vi: "Hãy nói chậm hơn một chút." }
          ]
        }
      ]
    },

    // =========================================================================
    // BUỔI 3
    // =========================================================================
    {
      id: "s3",
      badge: "Buổi 3",
      title: "Họp đầu ca, Điểm danh & Phân công",
      objective: "Thành thạo 28 từ vựng nhân sự – ca kíp và 8 chữ gốc (产, 班, 工, 上, 下, 出, 入, 开) để suy luận hàng chục từ ghép.",
      blocks: [
        {
          type: "vocab",
          title: "Từ vựng Họp đầu ca & Nhân sự",
          desc: "Mẹo: Sử dụng 多能工 (Multi) linh hoạt để hỗ trợ các vị trí nghẽn chuyền hoặc thiếu người.",
          items: [
            { zh: "早会", py: "zǎohuì", vi: "Họp ca đầu giờ", exZh: "大家集合开早会", exPy: "Dàjiā jíhé kāi zǎohuì le!", exVi: "Mọi người tập trung họp đầu giờ!" },
            { zh: "点名", py: "diǎnmíng", vi: "Điểm danh" },
            { zh: "出勤", py: "chūqín", vi: "Đi làm / Chuyên cần" },
            { zh: "请假", py: "qǐngjià", vi: "Xin nghỉ phép", exZh: "今天有两个人请假。", exPy: "Jīntiān yǒu liǎng ge rén qǐngjià.", exVi: "Hôm nay có hai người xin nghỉ." },
            { zh: "旷工", py: "kuànggōng", vi: "Tự ý nghỉ việc (Trốn làm)" },
            { zh: "迟到", py: "chídào", vi: "Đi muộn", exZh: "有人迟到吗？", exPy: "Yǒurén chídào ma?", exVi: "Có người đi muộn không?" },
            { zh: "离职", py: "lízhí", vi: "Nghỉ việc" },
            { zh: "加班人数", py: "jiābān rénshù", vi: "Số người tăng ca" },
            { zh: "人力", py: "rénlì", vi: "Nhân lực" },
            { zh: "领班", py: "lǐngbān", vi: "Leader" },
            { zh: "组长", py: "zǔzhǎng", vi: "Trưởng nhóm / Trưởng ca" },
            { zh: "员工", py: "yuángōng", vi: "Công nhân / OP" },
            { zh: "支持/支援", py: "zhīchí/zhīyuán", vi: "Hỗ trợ / Chi viện" },
            { zh: "工位/位置", py: "gōngwèi/wèizhì", vi: "Vị trí thao tác" },
            { zh: "熟练工/老员工", py: "shúliàngōng/Lǎo yuángōng", vi: "Thợ lành nghề / Nhân viên cũ" },
            { zh: "新员工", py: "xīn yuángōng", vi: "Nhân viên mới" },
            { zh: "临时工", py: "línshígōng", vi: "Công nhân thời vụ" },
            { zh: "实习生", py: "shíxíshēng", vi: "Thực tập sinh" },
            { zh: "多能工", py: "duōnénggōng", vi: "Công nhân đa năng (Multi)" },
            { zh: "培训", py: "péixùn", vi: "Đào tạo / Tập huấn" },
            { zh: "白班 / 夜班", py: "báibān/yèbān", vi: "Ca ngày / Ca đêm" },
            { zh: "生产", py: "shēngchǎn", vi: "Sản xuất" },
            { zh: "排程", py: "páichéng", vi: "Kế hoạch / Lịch trình" },
            { zh: "产量", py: "chǎnliàng", vi: "Sản lượng" },
            { zh: "安排", py: "ānpái", vi: "Sắp xếp" },
            { zh: "调换", py: "diàohuàn", vi: "Điều chuyển / Đổi chỗ" },
            { zh: "状态", py: "zhuàngtài", vi: "Trạng thái / Sức khỏe" },
            { zh: "离岗", py: "lígǎng", vi: "Rời vị trí làm việc" }
          ]
        },
        {
          type: "sentences",
          title: "Mẫu câu Nhân sự & Điểm danh",
          items: [
            { zh: "大家集合开早会，现在开始点名。", py: "Dàjiā jíhé kāi zǎohuì, xiànzài kāishǐ diǎnmíng.", vi: "Mọi người tập hợp họp đầu giờ, bây giờ bắt đầu điểm danh." },
            { zh: "今天出勤三十人，两人请假，一人迟到。", py: "Jīntiān chūqín sānshí rén, liǎng rén qǐngjià, yì rén chídào.", vi: "Hôm nay đi làm 30 người, 2 người xin nghỉ phép, 1 người đi muộn." },
            { zh: "我们线人力不够，请派两个人来支援。", py: "Wǒmen xiàn rénlì búgòu, qǐng pài liǎng gè rén lái zhīyuán.", vi: "Chuyền chúng tôi không đủ nhân lực, xin cử 2 người sang chi viện." },
            { zh: "领班统计一下今晚的加班人数。", py: "Lǐngbān tǒngjì yíxià jīnwǎn de jiābān rénshù.", vi: "Chuyền trưởng thống kê lại số người tăng ca tối nay nhé." }
          ]
        },
        {
          type: "radicals",
          title: "Mở rộng theo Chữ Gốc",
          desc: "Học 1 chữ gốc để suy ra 6–8 từ ghép công xưởng cực nhanh.",
          items: [
            {
              root: "产", py: "chǎn", meaning: "Sản xuất • Sản lượng",
              words: [
                { zh: "生产", py: "shēngchǎn", vi: "Sản xuất, chế tạo" },
                { zh: "排产", py: "páichǎn", vi: "Lập kế hoạch sản xuất" },
                { zh: "产能", py: "chǎnnéng", vi: "Năng suất dây chuyền" },
                { zh: "产量", py: "chǎnliàng", vi: "Sản lượng thực tế" },
                { zh: "超产", py: "chāochǎn", vi: "Sản xuất vượt định mức" },
                { zh: "停产", py: "tíngchǎn", vi: "Dừng dây chuyền sản xuất" },
                { zh: "量产", py: "liàngchǎn", vi: "Sản xuất hàng loạt" },
                { zh: "产品", py: "chǎnpǐn", vi: "Sản phẩm hoàn chỉnh" }
              ]
            },
            {
              root: "班", py: "bān", meaning: "Ca làm • Nhóm làm",
              words: [
                { zh: "上班", py: "shàngbān", vi: "Đi làm, bắt đầu ca" },
                { zh: "下班", py: "xiàbān", vi: "Tan ca, hết giờ làm" },
                { zh: "加班", py: "jiābān", vi: "Tăng ca, làm thêm giờ" },
                { zh: "班长", py: "bānzhǎng", vi: "Tổ trưởng / Trưởng ca" },
                { zh: "白班", py: "báibān", vi: "Ca ngày" },
                { zh: "夜班", py: "yèbān", vi: "Ca đêm" },
                { zh: "当班", py: "dāngbān", vi: "Đang trực ca" },
                { zh: "换班", py: "huànbān", vi: "Đổi ca, bàn giao ca" }
              ]
            },
            {
              root: "工", py: "gōng", meaning: "Công việc • Gia công",
              words: [
                { zh: "加工", py: "jiāgōng", vi: "Gia công sản phẩm" },
                { zh: "返工", py: "fǎngōng", vi: "Làm lại hàng lỗi (Rework)" },
                { zh: "工单", py: "gōngdān", vi: "Lệnh sản xuất (WO)" },
                { zh: "工序", py: "gōngxù", vi: "Công đoạn sản xuất" },
                { zh: "工时", py: "gōngshí", vi: "Giờ công định mức" },
                { zh: "工艺", py: "gōngyì", vi: "Quy trình công nghệ" },
                { zh: "帮工", py: "bānggōng", vi: "Thợ phụ, phụ việc" },
                { zh: "停工", py: "tínggōng", vi: "Ngừng việc, dừng chuyền" }
              ]
            },
            {
              root: "上", py: "shàng", meaning: "Lên • Vào ca",
              words: [
                { zh: "上料", py: "shàngliào", vi: "Cấp liệu vào chuyền" },
                { zh: "上班", py: "shàngbān", vi: "Đi làm, vào ca" },
                { zh: "上传", py: "shàngchuán", vi: "Tải dữ liệu lên" },
                { zh: "上架", py: "shàngjià", vi: "Xếp hàng lên kệ" },
                { zh: "上线", py: "shàngxiàn", vi: "Lên chuyền sản xuất" },
                { zh: "上级", py: "shàngjí", vi: "Cấp trên quản lý" }
              ]
            },
            {
              root: "下", py: "xià", meaning: "Xuống • Kết thúc",
              words: [
                { zh: "下班", py: "xiàbān", vi: "Tan làm, hết ca" },
                { zh: "下料", py: "xiàliào", vi: "Xuống liệu, cắt phôi" },
                { zh: "下单", py: "xiàdān", vi: "Đặt đơn hàng mới" },
                { zh: "下线", py: "xiàxiàn", vi: "Xuống chuyền thành phẩm" },
                { zh: "下属", py: "xiàshǔ", vi: "Nhân viên cấp dưới" },
                { zh: "下降", py: "xiàjiàng", vi: "Giảm sút sản lượng" }
              ]
            },
            {
              root: "出", py: "chū", meaning: "Ra • Xuất đi",
              words: [
                { zh: "出货", py: "chūhuò", vi: "Xuất hàng giao khách" },
                { zh: "出库", py: "chūkù", vi: "Xuất vật tư khỏi kho" },
                { zh: "出勤", py: "chūqín", vi: "Đi làm chuyên cần" },
                { zh: "出差", py: "chūchāi", vi: "Đi công tác xa" },
                { zh: "出口", py: "chūkǒu", vi: "Xuất khẩu hàng hóa" },
                { zh: "出错", py: "chūcuò", vi: "Phát sinh lỗi sai" }
              ]
            },
            {
              root: "入", py: "rù", meaning: "Vào • Nhập",
              words: [
                { zh: "入库", py: "rùkù", vi: "Nhập hàng vào kho" },
                { zh: "入职", py: "rùzhí", vi: "Nhận việc chính thức" },
                { zh: "入口", py: "rùkǒu", vi: "Cổng vào, lối vào" },
                { zh: "输入", py: "shūrù", vi: "Nhập liệu hệ thống" },
                { zh: "投入", py: "tóurù", vi: "Đưa vào vận hành" }
              ]
            },
            {
              root: "开", py: "kāi", meaning: "Mở • Khởi động",
              words: [
                { zh: "开机", py: "kāijī", vi: "Bật máy khởi động" },
                { zh: "开会", py: "kāihuì", vi: "Họp nhóm triển khai" },
                { zh: "开工", py: "kāigōng", vi: "Khởi công sản xuất" },
                { zh: "开发", py: "kāifā", vi: "Phát triển mẫu mới" }
              ]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // BUỔI 4
    // =========================================================================
    {
      id: "s4",
      badge: "Buổi 4",
      title: "Mã liệu & Quản lý Nguyên vật liệu (SMT)",
      objective: "Làm chủ chữ gốc 料 (liào), 49 từ vựng vật tư SMT/kho và các mẫu câu xử lý cấp liệu, nối liệu, sai liệu, WIP, đổi đơn hàng.",
      blocks: [
        {
          type: "radicals",
          title: "Chữ Gốc 料",
          desc: "Ghi nhớ các động từ đi kèm 料: 备 (chuẩn bị), 领 (nhận), 发 (phát), 退 (trả), 接 (nối), 缺 (thiếu), 错 (sai).",
          items: [
            {
              root: "料", py: "liào", meaning: "Nguyên vật liệu • Vật tư",
              words: [
                { zh: "材料", py: "cáiliào", vi: "Nguyên vật liệu" },
                { zh: "来料", py: "láiliào", vi: "Nguyên liệu đầu vào" },
                { zh: "发料", py: "fāliào", vi: "Phát liệu cho xưởng" },
                { zh: "待料", py: "dàiliào", vi: "Chờ liệu, thiếu vật tư" },
                { zh: "上料", py: "shàngliào", vi: "Lên liệu vào máy" },
                { zh: "下料", py: "xiàliào", vi: "Xuống liệu, cắt liệu" },
                { zh: "补料", py: "bǔliào", vi: "Bù liệu thiếu hụt" },
                { zh: "退料", py: "tuìliào", vi: "Trả liệu thừa về kho" }
              ]
            }
          ]
        },
        {
          type: "vocab",
          title: "Từ vựng Vật tư & SMT",
          desc: "Gồm 25 từ vật tư cơ bản và 24 thuật ngữ chuyên sâu (WIP, truy xuất, phòng lỗi, Changeover).",
          items: [
            { zh: "料号", py: "liàohào", vi: "Mã vật liệu (Part Number)" },
            { zh: "料卷", py: "liàojuǎn", vi: "Cuộn liệu (Liệu cuộn SMT)" },
            { zh: "散料/爆料", py: "sǎnliào/bàoliào", vi: "Liệu rơi / Liệu lẻ" },
            { zh: "备料", py: "bèiliào", vi: "Chuẩn bị liệu" },
            { zh: "领料", py: "lǐngliào", vi: "Lấy liệu / Nhận liệu" },
            { zh: "发料", py: "fāliào", vi: "Phát liệu / Cấp liệu" },
            { zh: "缺料", py: "quēliào", vi: "Thiếu liệu" },
            { zh: "错料", py: "cuòliào", vi: "Sai liệu / Nhầm liệu" },
            { zh: "余料", py: "yúliào", vi: "Liệu thừa" },
            { zh: "损耗", py: "sǔnhào", vi: "Hao hụt" },
            { zh: "扫码", py: "sǎomǎ", vi: "Quét mã vạch (Scan)" },
            { zh: "条形码", py: "tiáoxíngmǎ", vi: "Mã vạch (Barcode)" },
            { zh: "标签", py: "biāoqiān", vi: "Tem nhãn (Label)" },
            { zh: "核对", py: "héduì", vi: "Đối chiếu / Check lại" },
            { zh: "贴片", py: "tiēpiàn", vi: "Dán linh kiện (SMT)" },
            { zh: "站位", py: "zhànwèi", vi: "Vị trí cắm/dán liệu trên máy" },
            { zh: "接料", py: "jiēliào", vi: "Nối liệu (Nối cuộn SMT)" },
            { zh: "接料带", py: "jiēliàodài", vi: "Băng keo nối liệu" },
            { zh: "错发", py: "cuòfā", vi: "Phát nhầm / Phát sai" },
            { zh: "退料", py: "tuìliào", vi: "Trả lại liệu" },
            { zh: "等待料", py: "děngdàiliào", vi: "Chờ liệu" },
            { zh: "盘点", py: "pándiǎn", vi: "Kiểm kê tài sản/vật tư" },
            { zh: "损耗率", py: "sǔnhàolǜ", vi: "Tỷ lệ hao hụt" },
            { zh: "拆封", py: "chāifēng", vi: "Bóc tép / Bóc bao bì" },
            { zh: "防潮袋", py: "fángcháodài", vi: "Túi chống ẩm" },
            { zh: "换料", py: "huànliào", vi: "Đổi liệu / Thay liệu" },
            { zh: "混料", py: "hùnliào", vi: "Lẫn liệu / Trộn lẫn liệu" },
            { zh: "溢料", py: "yìliào", vi: "Tràn liệu / Tràn keo" },
            { zh: "抛料", py: "pāoliào", vi: "Bắn liệu / Rơi liệu (SMT)" },
            { zh: "在制品", py: "zàizhìpǐn", vi: "Hàng đang sản xuất (WIP)" },
            { zh: "积压", py: "jīyā", vi: "Tồn đọng / Ùn tắc" },
            { zh: "呆滞料", py: "dāizhìliào", vi: "Liệu ứ đọng / Chậm luân chuyển" },
            { zh: "特采", py: "tècǎi", vi: "Nhập đặc biệt (Special Accept)" },
            { zh: "隔离", py: "gélí", vi: "Cách ly / Niêm phong" },
            { zh: "报废", py: "bàofèi", vi: "Báo phế / Phế bỏ" },
            { zh: "跟踪", py: "gēnzōng", vi: "Theo dõi / Tracing" },
            { zh: "批次", py: "pīcì", vi: "Lô hàng (Batch)" },
            { zh: "确认", py: "quèrèn", vi: "Xác nhận" },
            { zh: "换单", py: "huàndān", vi: "Đổi đơn hàng (Changeover)" },
            { zh: "清线", py: "qīngxiàn", vi: "Dọn sạch chuyền / Xóa chuyền" },
            { zh: "防错", py: "fángcuò", vi: "Phòng lỗi (Poka-Yoke)" },
            { zh: "追溯", py: "zhuīsù", vi: "Truy xuất nguồn gốc" },
            { zh: "样品", py: "yàngpǐn", vi: "Hàng mẫu (Sample)" },
            { zh: "领料单", py: "lǐngliàodān", vi: "Phiếu xuất/nhận nguyên liệu" },
            { zh: "退料单", py: "tuìliàodān", vi: "Phiếu trả nguyên liệu" },
            { zh: "校验", py: "jiàoyàn", vi: "Hiệu chỉnh / Đối chiếu kiểm tra" },
            { zh: "停线", py: "tíngxiàn", vi: "Dừng chuyền" }
          ]
        },
        {
          type: "sentences",
          title: "Mẫu câu Mã liệu, Cấp liệu & Nối liệu",
          items: [
            { zh: "这个料号跟 BOM 单对不上。", py: "Zhège liàohào gēn BOM dān duì bù shàng.", vi: "Mã liệu này không khớp với bảng BOM." },
            { zh: "扫描标签，确认是不是正确的料。", py: "Sǎomiáo biāoqiān, quèrèn shì bù shì zhèngquè de liào.", vi: "Quét tem nhãn, xác nhận xem có đúng liệu không." },
            { zh: "拿错料会导致整批报废。", py: "Ná cuò liào huì dǎozhì zhěng pī bàofèi.", vi: "Lấy nhầm liệu sẽ dẫn đến phế bỏ cả lô." },
            { zh: "5 号机缺料了，快点去领料！", py: "Wǔ hào jī quēliào le, kuài diǎn qù lǐngliào!", vi: "Máy số 5 thiếu liệu rồi, mau đi lấy liệu!" },
            { zh: "产线等料停线 10 分钟了。", py: "Chǎnxiàn děngliào tíngxiàn shí fēnzhōng le.", vi: "Chuyền chờ liệu dừng máy 10 phút rồi." },
            { zh: "这盘料快用完了，准备接料。", py: "Zhè pán liào kuài yòng wán le, zhǔnbèi jiēliào.", vi: "Cuộn liệu này sắp hết rồi, chuẩn bị nối liệu." },
            { zh: "接料错位了，机器报警了。", py: "Jiēliào cuòwèi le, jīqì bàojǐng le.", vi: "Nối liệu bị lệch vị trí rồi, máy báo động rồi." },
            { zh: "IC 必须放在防潮袋里。", py: "IC bìxū fàng zài fángcháodài lǐ.", vi: "Chip IC bắt buộc phải để trong túi chống ẩm." },
            { zh: "拆封了的料要优先使用。", py: "Chāifēng le de liào yào yōuxiān shǐyòng.", vi: "Liệu đã bóc bao bì rồi phải ưu tiên dùng trước." }
          ]
        },
        {
          type: "sentences",
          title: "Mẫu câu Xử lý sự cố & Đổi đơn",
          items: [
            { zh: "换料后一定要让 IPQC 确认。", py: "Huànliào hòu yīdìng yào ràng IPQC quèrèn.", vi: "Sau khi đổi liệu nhất định phải bảo IPQC xác nhận." },
            { zh: "这两盘料混在一起了，赶紧隔离！", py: "Zhè liǎng pán liào hùn zài yīqǐ le, gǎnjǐn gélí!", vi: "Hai cuộn liệu này bị lẫn vào nhau rồi, mau cách ly ngay!" },
            { zh: "发现上错料，立刻按停线按钮。", py: "Fāxiàn shàng cuò liào, lìkè àn tíngxiàn ànniǔ.", vi: "Phát hiện lắp sai liệu, bấm nút dừng chuyền ngay lập tức." },
            { zh: "错料影响了 50 板，全部要追溯。", py: "Cuòliào yǐngxiǎng le wǔshí bǎn, quánbù yào zhuīsù.", vi: "Sai liệu ảnh hưởng 50 bo mạch, tất cả phải truy xuất lại." },
            { zh: "产线 WIP 积压太多了，后段快点！", py: "Chǎnxiàn WIP jīyā tài duō le, hòuduàn kuài diǎn!", vi: "WIP trên chuyền tồn đọng nhiều quá, đoạn sau nhanh lên!" },
            { zh: "换单前必须清线，不能留上一单的料。", py: "Huàndān qián bìxū qīngxiàn, bùnéng liú shàng yī dān de liào.", vi: "Trước khi chuyển đơn bắt buộc phải dọn sạch chuyền." },
            { zh: "抛料率太高，叫 ME 来检查飞达 (Feeder)。", py: "Pāoliào lǜ tài gāo, jiào ME lái jiǎnchá Feeder.", vi: "Tỷ lệ bắn liệu cao quá, gọi ME qua kiểm tra Feeder." },
            { zh: "报告主管，B 线因为错料停线 15 分钟。", py: "Bàogào zhǔguǎn, B xiàn yīnwèi cuòliào tíngxiàn shíwǔ fēnzhōng.", vi: "Báo cáo chủ quản, chuyền B vì sai liệu nên dừng chuyền 15 phút." }
          ]
        }
      ]
    },

    // =========================================================================
    // BÀI TẬP BUỔI 4 (25 TỪ MỚI)
    // =========================================================================
    {
      id: "s4-ex",
      badge: "BT Buổi 4",
      isExercise: true,
      title: "Bài tập Từ mới Buổi 4 (25 từ)",
      objective: "Ôn luyện và kiểm tra riêng 25 từ mới về Mã liệu & Nguyên vật liệu.",
      blocks: [
        {
          type: "vocab",
          title: "25 Từ mới Buổi 4",
          items: [
            { zh: "料号", py: "liàohào", vi: "1. Mã vật liệu (Part Number)" },
            { zh: "料卷", py: "liàojuǎn", vi: "2. Cuộn liệu (Liệu cuộn SMT)" },
            { zh: "散料/爆料", py: "sǎnliào/bàoliào", vi: "3. Liệu rơi / Liệu lẻ" },
            { zh: "备料", py: "bèiliào", vi: "4. Chuẩn bị liệu" },
            { zh: "领料", py: "lǐngliào", vi: "5. Lấy liệu / Nhận liệu" },
            { zh: "发料", py: "fāliào", vi: "6. Phát liệu / Cấp liệu" },
            { zh: "缺料", py: "quēliào", vi: "7. Thiếu liệu" },
            { zh: "错料", py: "cuòliào", vi: "8. Sai liệu / Nhầm liệu" },
            { zh: "余料", py: "yúliào", vi: "9. Liệu thừa" },
            { zh: "损耗", py: "sǔnhào", vi: "10. Hao hụt" },
            { zh: "扫码", py: "sǎomǎ", vi: "11. Quét mã vạch (Scan)" },
            { zh: "条形码", py: "tiáoxíngmǎ", vi: "12. Mã vạch (Barcode)" },
            { zh: "标签", py: "biāoqiān", vi: "13. Tem nhãn (Label)" },
            { zh: "核对", py: "héduì", vi: "14. Đối chiếu / Check lại" },
            { zh: "贴片", py: "tiēpiàn", vi: "15. Dán linh kiện (SMT)" },
            { zh: "站位", py: "zhànwèi", vi: "16. Vị trí cắm/dán liệu trên máy" },
            { zh: "接料", py: "jiēliào", vi: "17. Nối liệu (Nối cuộn SMT)" },
            { zh: "接料带", py: "jiēliàodài", vi: "18. Băng keo nối liệu" },
            { zh: "错发", py: "cuòfā", vi: "19. Phát nhầm / phát sai" },
            { zh: "退料", py: "tuìliào", vi: "20. Trả lại liệu" },
            { zh: "等待料", py: "děngdàiliào", vi: "21. Chờ liệu" },
            { zh: "盘点", py: "pándiǎn", vi: "22. Kiểm kê tài sản/vật tư" },
            { zh: "损耗率", py: "sǔnhàolǜ", vi: "23. Tỷ lệ hao hụt" },
            { zh: "拆封", py: "chāifēng", vi: "24. Bóc tép / Bóc bao bì" },
            { zh: "防潮袋", py: "fángcháodài", vi: "25. Túi chống ẩm" }
          ]
        }
      ]
    },

    // =========================================================================
    // BUỔI 5
    // =========================================================================
    {
      id: "s5",
      badge: "Buổi 5",
      title: "Kiểm soát Chất lượng (QC) & Xử lý Lỗi",
      objective: "Nắm quy trình kiểm tra 4 cấp (来料/巡检/抽检/全检), từ vựng QC và quy trình 4 bước báo cáo lỗi cho Chủ quản.",
      blocks: [
        {
          type: "radicals",
          title: "Chữ Gốc 检",
          items: [
            {
              root: "检", py: "jiǎn", meaning: "Kiểm tra chất lượng",
              words: [
                { zh: "来料检验", py: "láiliào jiǎnyàn", vi: "Kiểm tra đầu vào (IQC)" },
                { zh: "巡检", py: "xúnjiǎn", vi: "Kiểm tra tuần tra chuyền (IPQC)" },
                { zh: "抽检", py: "chōujiǎn", vi: "Kiểm tra lấy mẫu ngẫu nhiên" },
                { zh: "全检", py: "quánjiǎn", vi: "Kiểm tra toàn bộ 100%" }
              ]
            }
          ]
        },
        {
          type: "vocab",
          title: "Từ vựng Chất lượng & Xử lý",
          items: [
            { zh: "质量", py: "zhìliàng", vi: "Chất lượng" },
            { zh: "不良", py: "bùliáng", vi: "Lỗi" },
            { zh: "良品", py: "liángpǐn", vi: "Hàng đạt (OK)" },
            { zh: "不良品", py: "bùliángpǐn", vi: "Hàng lỗi (NG)" },
            { zh: "异常", py: "yìcháng", vi: "Bất thường" },
            { zh: "原因", py: "yuányīn", vi: "Nguyên nhân" },
            { zh: "处理", py: "chǔlǐ", vi: "Xử lý" },
            { zh: "检查", py: "jiǎnchá", vi: "Kiểm tra" },
            { zh: "复查", py: "fùchá", vi: "Kiểm tra lại" },
            { zh: "改善", py: "gǎishàn", vi: "Cải thiện" },
            { zh: "报告", py: "bàogào", vi: "Báo cáo" },
            { zh: "停止", py: "tíngzhǐ", vi: "Dừng" },
            { zh: "隔离", py: "gélí", vi: "Cách ly" }
          ]
        },
        {
          type: "vocab",
          title: "20 Lỗi Thường Gặp Trong SMT",
          items: [
            { zh: "缺件", py: "quē jiàn", vi: "1. Thiếu linh kiện" },
            { zh: "错件", py: "cuò jiàn", vi: "2. Sai linh kiện" },
            { zh: "反件", py: "fǎn jiàn", vi: "3. Lắp ngược linh kiện" },
            { zh: "立碑", py: "lì bēi", vi: "4. Linh kiện dựng đứng" },
            { zh: "偏位", py: "piān wèi", vi: "5. Lệch vị trí" },
            { zh: "桥连", py: "qiáo lián", vi: "6. Cầu hàn" },
            { zh: "虚焊", py: "xū hàn", vi: "7. Hàn thiếu" },
            { zh: "多锡", py: "duō xī", vi: "8. Thừa thiếc" },
            { zh: "少锡", py: "shǎo xī", vi: "9. Thiếu thiếc" },
            { zh: "锡珠", py: "xī zhū", vi: "10. Hạt thiếc" },
            { zh: "连锡", py: "lián xī", vi: "11. Dính thiếc" },
            { zh: "短路", py: "duǎn lù", vi: "12. Chập mạch" },
            { zh: "开路", py: "kāi lù", vi: "13. Hở mạch" },
            { zh: "极性错", py: "jí xìng cuò", vi: "14. Sai cực tính" },
            { zh: "漏印", py: "lòu yìn", vi: "15. In thiếu (thiếu kem hàn)" },
            { zh: "偏印", py: "piān yìn", vi: "16. In lệch (kem hàn lệch)" },
            { zh: "锡膏少", py: "xī gāo shǎo", vi: "17. Ít kem hàn" },
            { zh: "锡膏多", py: "xī gāo duō", vi: "18. Nhiều kem hàn" },
            { zh: "元件损坏", py: "yuán jiàn sǔn huài", vi: "19. Linh kiện hư hỏng" },
            { zh: "板弯", py: "bǎn wān", vi: "20. Cong vênh PCB" }
          ]
        },
        {
          type: "sentences",
          title: "Mẫu câu Phát hiện & Cải thiện",
          items: [
            { zh: "品质源于细节，细节决定成败！", py: "Pǐnzhì yuányú xìjié, xìjié juédìng chéngbài!", vi: "Chất lượng đến từ chi tiết, chi tiết quyết định thành bại!" },
            { zh: "出现质量问题了。", py: "Chūxiàn zhìliàng wèntí le.", vi: "Đã phát sinh vấn đề chất lượng." },
            { zh: "发现了NG产品。", py: "Fāxiàn le NG chǎnpǐn.", vi: "Đã phát hiện sản phẩm NG." },
            { zh: "有多少个不良品？", py: "Yǒu duōshǎo ge bùliángpǐn?", vi: "Có bao nhiêu sản phẩm lỗi?" },
            { zh: "原因是什么？", py: "Yuányīn shì shénme?", vi: "Nguyên nhân là gì?" },
            { zh: "我们正在查找原因。", py: "Wǒmen zhèngzài cházhǎo yuányīn.", vi: "Chúng tôi đang tìm nguyên nhân." },
            { zh: "请先隔离不良品。", py: "Qǐng xiān gélí bùliángpǐn.", vi: "Vui lòng cách ly hàng lỗi trước." },
            { zh: "请通知质量部门。", py: "Qǐng tōngzhī zhìliàng bùmén.", vi: "Vui lòng thông báo bộ phận chất lượng." },
            { zh: "问题已经处理好了，我们会继续改善。", py: "Wèntí yǐjīng chǔlǐ hǎo le, wǒmen huì jìxù gǎishàn.", vi: "Vấn đề đã xử lý xong, chúng tôi sẽ tiếp tục cải thiện." }
          ]
        },
        {
          type: "dialogue",
          title: "Hội thoại: Chủ quản & Leader",
          lines: [
            { role: "a", label: "Chủ quản", zh: "今天有质量问题吗？", py: "Jīntiān yǒu zhìliàng wèntí ma?", vi: "Hôm nay có vấn đề chất lượng không?" },
            { role: "b", label: "Leader", zh: "有，发现了一些 NG 产品。", py: "Yǒu, fāxiàn le yīxiē NG chǎnpǐn.", vi: "Có, đã phát hiện một số sản phẩm NG." },
            { role: "a", label: "Chủ quản", zh: "有多少个？", py: "Yǒu duōshǎo ge?", vi: "Có bao nhiêu sản phẩm?" },
            { role: "b", label: "Leader", zh: "有五十个。", py: "Yǒu wǔshí ge.", vi: "Có 50 sản phẩm." },
            { role: "a", label: "Chủ quản", zh: "原因找到了吗？", py: "Yuányīn zhǎodào le ma?", vi: "Đã tìm ra nguyên nhân chưa?" },
            { role: "b", label: "Leader", zh: "还没找到，正在查找。", py: "Hái méi zhǎodào, zhèngzài cházhǎo.", vi: "Chưa tìm ra, đang tìm kiếm." }
          ]
        },
        {
          type: "steps",
          title: "Quy trình 4 bước của Leader",
          items: [
            { num: "Bước 1", title: "Báo cáo", desc: "Thông báo ngay sự cố chất lượng (BGA sai linh kiện, NG sau AOI, lỗi lặp lại SMT)." },
            { num: "Bước 2", title: "Mô tả lỗi", desc: "Nêu rõ hiện tượng bất thường trên chuyền." },
            { num: "Bước 3", title: "Số lượng", desc: "Cung cấp chính xác số hàng NG." },
            { num: "Bước 4", title: "Biện pháp xử lý", desc: "Cách ly hàng lỗi (隔离) và phối hợp tìm nguyên nhân (查找原因)." }
          ]
        }
      ]
    },

    // =========================================================================
    // BUỔI 6
    // =========================================================================
    {
      id: "s6",
      badge: "Buổi 6",
      title: "Báo cáo Chủ quản & Tổng kết Thực chiến",
      objective: "Tổng hợp từ vựng Tổ chức & Kỷ luật, cấu trúc báo cáo cuối ca, bàn giao ca sau và đóng vai Leader báo cáo.",
      blocks: [
        {
          type: "steps",
          title: "Nghiệp vụ 4 bước của Leader",
          items: [
            { num: "01", title: "Họp Đầu Ca", desc: "Điểm danh (点名) và phân công vị trí (安排)." },
            { num: "02", title: "Quản Lý Vật Liệu", desc: "Đối chiếu (核对), bổ sung kịp thời (及时补料), chống sai liệu (防止错料)." },
            { num: "03", title: "Kiểm Soát Lỗi", desc: "Cách ly ngay (立即隔离), tìm nguyên nhân (查找原因), cải thiện (持续改善)." },
            { num: "04", title: "Báo Cáo Chủ Quản", desc: "Tổng kết tiến độ, sản lượng và bàn giao ca." }
          ]
        },
        {
          type: "vocab",
          title: "Từ vựng Tổ chức & Kỷ luật",
          items: [
            { zh: "管理", py: "guǎnlǐ", vi: "Quản lý" },
            { zh: "安排", py: "ānpái", vi: "Sắp xếp" },
            { zh: "指挥", py: "zhǐhuī", vi: "Chỉ huy" },
            { zh: "讲解", py: "jiǎngjiě", vi: "Giải thích" },
            { zh: "培训", py: "péixùn", vi: "Đào tạo" },
            { zh: "执行", py: "zhíxíng", vi: "Thực hiện" },
            { zh: "规定", py: "guīdìng", vi: "Quy định" },
            { zh: "安全", py: "ānquán", vi: "An toàn" }
          ]
        },
        {
          type: "sentences",
          title: "Báo cáo Cuối ca & Bàn giao",
          items: [
            { zh: "今天的生产任务已经完成了。", py: "Jīntiān de shēngchǎn rènwu yǐjīng wánchéng le.", vi: "Nhiệm vụ sản xuất hôm nay đã hoàn thành." },
            { zh: "我们已经安排好人员和物料。", py: "Wǒmen yǐjīng ānpái hǎo rényuán hé wùliào.", vi: "Chúng tôi đã sắp xếp ổn thỏa nhân sự và vật liệu." },
            { zh: "异常问题已经立即处理并隔离了。", py: "Yìcháng wèntí yǐjīng lìjí chǔlǐ bìng gélí le.", vi: "Vấn đề bất thường đã được xử lý và cách ly ngay lập tức." },
            { zh: "全体员工都严格执行安全规定。", py: "Quántǐ yuángōng dōu yángé zhíxíng ānquán guīdìng.", vi: "Toàn thể nhân viên đều nghiêm túc thực hiện quy định an toàn." },
            { zh: "本班的产量和效率都达到标准了。", py: "Běn bān de chǎnliàng hé xiàolǜ dōu dádào biāozhǔn le.", vi: "Sản lượng và hiệu suất của ca này đều đạt tiêu chuẩn." },
            { zh: "所有数据已经记录好，准备跟下一班交接。", py: "Suǒyǒu shùjù yǐjīng jìlù hǎo, zhǔnbèi gēn xià yī bān jiāojiē.", vi: "Mọi số liệu đã được ghi chép xong, sẵn sàng bàn giao cho ca sau." },
            { zh: "祝大家工作顺利！", py: "Zhù dàjiā gōngzuò shùnlì!", vi: "Chúc các bạn công tác thuận lợi!" }
          ]
        },
        {
          type: "dialogue",
          title: "Hội thoại: Báo cáo Cuối ca",
          lines: [
            { role: "a", label: "Chủ quản", zh: "今天生产线有什么问题吗？", py: "Jīntiān shēngchǎnxiàn yǒu shénme wèntí ma?", vi: "Tình hình trên chuyền hôm nay thế nào?" },
            { role: "b", label: "Leader", zh: "主管，今天的目标已经完成了。", py: "Zhǔguǎn, jīntiān de mùbiāo yǐjīng wánchéng le.", vi: "Chủ quản, mục tiêu hôm nay đã hoàn thành rồi." },
            { role: "a", label: "Chủ quản", zh: "质量和物料有异常吗？", py: "Zhìliàng hé wùliào yǒu yìcháng ma?", vi: "Chất lượng và vật liệu có bất thường gì không?" },
            { role: "b", label: "Leader", zh: "有两个 NG，我们已经立即隔离并复查好了。", py: "Yǒu liǎng ge NG, wǒmen yǐjīng lìjí gélí bìng fùchá hǎo le.", vi: "Có 2 hàng NG, chúng tôi đã cách ly ngay và kiểm tra lại xong." }
          ]
        }
      ]
    }
  ]
};
