/* ==========================================================================
   DI SAN — INTERACTIVE EXPERIENCE & SCROLL MORPH ENGINE (app.js)
   Pure Typography (Zero Emojis/Icons) • Clean Modular ES6
   ========================================================================== */

// =========================================
// 1. NỘI DUNG CÁC CHỦ ĐỀ KHÁM PHÁ
// =========================================
const QNA_TOPICS = {
  hue: {
    id: 'hue',
    badge: 'Di Sản Xứ Huế',
    title: 'KHÁM PHÁ SÔNG HƯƠNG – DÒNG SÔNG DI SẢN XỨ HUẾ',
    stageTitle: 'HƯƠNG GIANG BẮT BÀI',
    stageSubtitle: 'Lắng nghe câu hỏi về dòng sông di sản xứ Huế.<br>Nhanh tay gõ mõ chọn đúng thẻ bài đáp án để giành cờ nheo vàng.',
    roundDurationMs: 45000,
    questions: [
      {
        id: 'hue-1',
        topicLabel: 'Sông Hương - Câu 1',
        cardTag: 'Nguồn Cội',
        question: 'Câu 1. Sông Hương bắt nguồn từ đâu?',
        options: {
          A: 'Dãy núi Bạch Mã.',
          B: 'Dãy Trường Sơn.',
          C: 'Vườn quốc gia Bạch Mã và vùng núi phía Nam Huế.',
          D: 'Đầm phá Tam Giang.'
        },
        answer: 'C',
        explanation: 'Sông Hương có hai nhánh nguồn chính là Tả Trạch và Hữu Trạch, bắt nguồn từ vùng núi Trường Sơn phía Nam Huế (khu vực Vườn quốc gia Bạch Mã và vùng núi phía Nam Huế). Hai nhánh gặp nhau tại ngã ba Bằng Lãng rồi hợp thành dòng sông Hương.'
      },
      {
        id: 'hue-2',
        topicLabel: 'Sông Hương - Câu 2',
        cardTag: 'Biểu Tượng',
        question: 'Câu 2. Vì sao sông Hương được xem là biểu tượng đặc trưng của thành phố Huế?',
        options: {
          A: 'Vì đây là con sông dài nhất Việt Nam.',
          B: 'Vì gắn liền với lịch sử, văn hóa, kiến trúc và đời sống người dân Huế.',
          C: 'Vì đây là con sông có lưu lượng nước lớn nhất miền Trung.',
          D: 'Vì hai bên bờ sông hoàn toàn không có công trình xây dựng.'
        },
        answer: 'B',
        explanation: 'Sông Hương gắn bó mật thiết với Kinh thành Huế, các công trình di sản, thơ ca, âm nhạc và sinh hoạt thường ngày của người dân. Đây là một phần không thể tách rời của bản sắc văn hóa Huế.'
      },
      {
        id: 'hue-3',
        topicLabel: 'Sông Hương - Câu 3',
        cardTag: 'Kiến Trúc',
        question: 'Câu 3. Cầu Trường Tiền bắc qua dòng sông nào?',
        options: {
          A: 'Sông Bồ.',
          B: 'Sông Ô Lâu.',
          C: 'Sông Hương.',
          D: 'Sông An Cựu.'
        },
        answer: 'C',
        explanation: 'Cầu Trường Tiền là một trong những biểu tượng kiến trúc nổi bật của Huế, bắc qua sông Hương và nối liền hai bờ khu vực trung tâm thành phố.'
      },
      {
        id: 'hue-4',
        topicLabel: 'Sông Hương - Câu 4',
        cardTag: 'Văn Hóa Đêm',
        question: 'Câu 4. Hoạt động văn hóa nào sau đây thường được du khách trải nghiệm khi đến với sông Hương vào buổi tối?',
        options: {
          A: 'Nghe ca Huế trên thuyền rồng.',
          B: 'Tham gia lễ hội đua thuyền trên biển.',
          C: 'Khám phá các hang động dưới lòng sông.',
          D: 'Trượt tuyết trên mặt nước.'
        },
        answer: 'A',
        explanation: 'Ca Huế trên sông Hương là một loại hình nghệ thuật truyền thống đặc sắc. Du khách có thể ngồi trên thuyền rồng, thưởng thức những làn điệu dân ca và ngắm cảnh Huế về đêm.'
      },
      {
        id: 'hue-5',
        topicLabel: 'Sông Hương - Câu 5',
        cardTag: 'Bảo Tồn Di Sản',
        question: 'Câu 5. Nếu sông Hương bị ô nhiễm nghiêm trọng, điều gì sẽ bị ảnh hưởng nhiều nhất?',
        options: {
          A: 'Chỉ hoạt động đánh bắt thủy sản.',
          B: 'Chỉ hoạt động du lịch đường thủy.',
          C: 'Hệ sinh thái, cảnh quan, du lịch và đời sống văn hóa của người dân.',
          D: 'Không ảnh hưởng đáng kể vì sông có khả năng tự làm sạch.'
        },
        answer: 'C',
        explanation: 'Sông Hương không chỉ có giá trị về môi trường mà còn mang ý nghĩa lịch sử, văn hóa và du lịch. Bảo vệ dòng sông chính là bảo vệ cảnh quan, hệ sinh thái và di sản của Huế.'
      }
    ]
  },

  doimoi: {
    id: 'doimoi',
    badge: 'Hành Trình Đổi Mới',
    title: 'QUÁ TRÌNH ĐẤT NƯỚC TIẾN LÊN ĐỔI MỚI DƯỚI SỰ LÃNH ĐẠO CỦA ĐẢNG',
    stageTitle: 'DẤU ẤN ĐỔI MỚI',
    stageSubtitle: 'Thử thách hiểu biết về quá trình đất nước tiến lên Đổi mới dưới sự lãnh đạo của Đảng.<br>Chọn đúng lá bài lịch sử để giành trọn cờ vàng chiến thắng.',
    roundDurationMs: 50000,
    questions: [
      {
        id: 'dm-1',
        topicLabel: 'Đổi Mới - Câu 1',
        cardTag: 'Trước Đổi Mới',
        question: 'Câu 1. Trong thời kỳ trước đổi mới, đặc trưng nào là quan trọng nhất của nền kinh tế xã hội chủ nghĩa?',
        options: {
          A: 'Sản xuất hàng hóa.',
          B: 'Kế hoạch hóa tập trung, quan liêu, bao cấp.',
          C: 'Phân bổ nguồn lực theo thị trường tự do.',
          D: 'Cơ chế thị trường cạnh tranh hoàn hảo.'
        },
        answer: 'B',
        explanation: 'Trước đổi mới (trước năm 1986), đặc trưng quan trọng nhất của mô hình kinh tế cũ là cơ chế kế hoạch hóa tập trung, quan liêu, bao cấp; Nhà nước quản lý nền kinh tế chủ yếu bằng mệnh lệnh hành chính và hệ thống chỉ tiêu pháp lệnh.'
      },
      {
        id: 'dm-2',
        topicLabel: 'Đổi Mới - Câu 2',
        cardTag: 'Cơ Chế Bao Cấp',
        question: 'Câu 2. Chế độ bao cấp được thực hiện dưới hình thức nào mà hạch toán kinh tế chỉ là hình thức?',
        options: {
          A: 'Bao cấp qua giá, qua chế độ tem phiếu và qua chế độ cấp phát vốn của ngân sách.',
          B: 'Bao cấp hoàn toàn bằng ngoại tệ mạnh theo năng suất lao động.',
          C: 'Tự chủ tài chính hoàn toàn cho các doanh nghiệp tư nhân.',
          D: 'Phân phối thông qua thị trường chứng khoán và hệ thống tín dụng thương mại.'
        },
        answer: 'A',
        explanation: 'Trong cơ chế cũ, chế độ bao cấp được thực hiện chủ yếu qua 3 hình thức: bao cấp qua giá, bao cấp qua chế độ tem phiếu và bao cấp theo chế độ cấp phát vốn của ngân sách không ràng buộc trách nhiệm vật chất, khiến hạch toán kinh tế chỉ còn là hình thức.'
      },
      {
        id: 'dm-3',
        topicLabel: 'Đổi Mới - Câu 3',
        cardTag: 'Bước Đột Phá',
        question: 'Câu 3. Hội nghị nào của Ban Chấp hành Trung ương Đảng khóa V quyết định phải dứt khoát xóa bỏ cơ chế tập trung quan liêu bao cấp, thực hiện hạch toán kinh doanh XHCN?',
        options: {
          A: 'Hội nghị Trung ương 6 (tháng 7/1984).',
          B: 'Hội nghị Trung ương 7 (tháng 12/1984).',
          C: 'Hội nghị Trung ương 8 (tháng 6/1985).',
          D: 'Hội nghị Trung ương 9 (tháng 12/1985).'
        },
        answer: 'C',
        explanation: 'Hội nghị Trung ương 8 khóa V (tháng 6/1985) về Giá - Lương - Tiền là bước đột phá thứ hai trong đổi mới tư duy kinh tế của Đảng, chủ trương dứt khoát xóa bỏ cơ chế tập trung quan liêu, bao cấp, thực hiện cơ chế một giá và hạch toán kinh doanh XHCN.'
      },
      {
        id: 'dm-4',
        topicLabel: 'Đổi Mới - Câu 4',
        cardTag: 'Đại Hội VI (1986)',
        question: 'Câu 4. Đại hội VI Đảng Cộng sản Việt Nam (12/1986) đã hoạch định điều gì quan trọng?',
        options: {
          A: 'Đường lối đổi mới toàn diện, sâu sắc và triệt để đất nước.',
          B: 'Chỉ đổi mới hạn chế trong lĩnh vực văn hóa, giữ nguyên cơ chế bao cấp.',
          C: 'Đóng cửa nền kinh tế để tự cung tự cấp hoàn toàn.',
          D: 'Hoàn thành công nghiệp hóa, hiện đại hóa ngay trong năm 1990.'
        },
        answer: 'A',
        explanation: 'Đại hội VI của Đảng (tháng 12/1986) với tinh thần "nhìn thẳng vào sự thật, đánh giá đúng sự thật, nói rõ sự thật" đã khởi xướng và hoạch định đường lối Đổi mới toàn diện đất nước, mở ra bước ngoặt lịch sử cho cách mạng Việt Nam.'
      },
      {
        id: 'dm-5',
        topicLabel: 'Đổi Mới - Câu 5',
        cardTag: 'Trọng Tâm Đổi Mới',
        question: 'Câu 5. Đâu là một trong những nội dung quan trọng được chú trọng trong công cuộc đổi mới của Việt Nam?',
        options: {
          A: 'Phát triển kinh tế nhiều thành phần, vận hành theo cơ chế thị trường có sự quản lý của Nhà nước theo định hướng XHCN.',
          B: 'Chỉ duy trì duy nhất thành phần kinh tế quốc doanh.',
          C: 'Xóa bỏ hoàn toàn vai trò quản lý vĩ mô của Nhà nước.',
          D: 'Tách rời tăng trưởng kinh tế khỏi tiến bộ và công bằng xã hội.'
        },
        answer: 'A',
        explanation: 'Đảng chủ trương giải phóng mạnh mẽ sức sản xuất, phát triển nền kinh tế hàng hóa nhiều thành phần vận hành theo cơ chế thị trường có sự quản lý của Nhà nước theo định hướng xã hội chủ nghĩa, kết hợp tăng trưởng kinh tế với tiến bộ và công bằng xã hội.'
      },
      {
        id: 'dm-6',
        topicLabel: 'Đổi Mới - Câu 6',
        cardTag: 'Đổi Mới Tư Duy',
        question: 'Câu 6. Tư duy của Đảng về kinh tế thị trường trong quá trình Đổi mới là gì?',
        options: {
          A: 'Kinh tế thị trường là sản phẩm riêng có của chủ nghĩa tư bản.',
          B: 'Kinh tế thị trường là thành tựu phát triển chung của văn minh nhân loại, không đối lập với chủ nghĩa xã hội.',
          C: 'Kinh tế thị trường chỉ là giải pháp tình thế trong vài năm.',
          D: 'Kinh tế thị trường hoàn toàn tự phát, không cần định hướng hay điều tiết.'
        },
        answer: 'B',
        explanation: 'Bước đột phá lý luận quan trọng của Đảng là khẳng định: Sản xuất hàng hóa và kinh tế thị trường không phải là cái riêng có của CNTB mà là thành tựu phát triển chung của văn minh nhân loại, tồn tại khách quan và cần thiết cho công cuộc xây dựng CNXH.'
      },
      {
        id: 'dm-7',
        topicLabel: 'Đổi Mới - Câu 7',
        cardTag: 'Nhận Thức Đúng',
        question: 'Câu 7. Chọn câu SAI khi nói về kinh tế thị trường định hướng xã hội chủ nghĩa ở Việt Nam?',
        options: {
          A: 'Vận hành đầy đủ, đồng bộ theo các quy luật của kinh tế thị trường.',
          B: 'Có sự quản lý của Nhà nước pháp quyền XHCN, do Đảng Cộng sản Việt Nam lãnh đạo.',
          C: 'Là nền kinh tế khép kín, phủ nhận kinh tế tư nhân và hội nhập quốc tế.',
          D: 'Hướng tới mục tiêu "dân giàu, nước mạnh, dân chủ, công bằng, văn minh".'
        },
        answer: 'C',
        explanation: 'Câu C là câu SAI. Kinh tế thị trường định hướng XHCN ở Việt Nam phát huy tối đa tiềm năng của mọi thành phần kinh tế (kinh tế nhà nước giữ vai trò chủ đạo, kinh tế tư nhân là một động lực quan trọng) và chủ động, tích cực hội nhập quốc tế sâu rộng.'
      },
      {
        id: 'dm-8',
        topicLabel: 'Đổi Mới - Câu 8',
        cardTag: 'Quy Luật Phát Triển',
        question: 'Câu 8. Đâu là một trong những mối quan hệ lớn phản ánh quy luật đổi mới và phát triển ở Việt Nam?',
        options: {
          A: 'Quan hệ giữa đổi mới, ổn định và phát triển; giữa đổi mới kinh tế và đổi mới chính trị.',
          B: 'Quan hệ giữa cơ chế tem phiếu và phân phối bình quân chủ nghĩa.',
          C: 'Quan hệ giữa bế quan tỏa cảng và tự cấp tự túc.',
          D: 'Quan hệ giữa mệnh lệnh hành chính và xóa bỏ lưu thông hàng hóa.'
        },
        answer: 'A',
        explanation: 'Cương lĩnh xây dựng đất nước và các văn kiện Đại hội Đảng đã đúc kết các mối quan hệ lớn phản ánh quy luật đổi mới ở Việt Nam, đứng đầu là mối quan hệ giữa đổi mới, ổn định và phát triển; giữa đổi mới kinh tế và đổi mới chính trị.'
      },
      {
        id: 'dm-9',
        topicLabel: 'Đổi Mới - Câu 9',
        cardTag: 'Cột Mốc 2008',
        question: 'Câu 9. Năm 2008, Việt Nam đã đạt được bước tiến quan trọng nào trong phát triển kinh tế?',
        options: {
          A: 'Ra khỏi tình trạng nước nghèo, kém phát triển, trở thành quốc gia đang phát triển có thu nhập trung bình.',
          B: 'Bắt đầu thí điểm cơ chế khoán sản phẩm trong nông nghiệp.',
          C: 'Lần đầu tiên ban hành Luật Đầu tư nước ngoài tại Việt Nam.',
          D: 'Chính thức bãi bỏ chế độ tem phiếu trên phạm vi cả nước.'
        },
        answer: 'A',
        explanation: 'Năm 2008, thu nhập bình quân đầu người của Việt Nam vượt mốc 1.000 USD, đưa đất nước chính thức ra khỏi nhóm nước đang phát triển có thu nhập thấp để bước vào nhóm nước đang phát triển có thu nhập trung bình.'
      },
      {
        id: 'dm-10',
        topicLabel: 'Đổi Mới - Câu 10',
        cardTag: 'Bài Học Lịch Sử',
        question: 'Câu 10. Một trong những bài học lớn được Đại hội XII và xuyên suốt quá trình Đổi mới của Đảng nhấn mạnh là gì?',
        options: {
          A: 'Đổi mới phải luôn quán triệt quan điểm "dân là gốc", vì lợi ích của nhân dân, dựa vào nhân dân.',
          B: 'Đổi mới chỉ dựa vào nguồn lực tài chính vay từ nước ngoài.',
          C: 'Tăng trưởng kinh tế bằng mọi giá, không cần chú trọng văn hóa và môi trường.',
          D: 'Sao chép nguyên bản mô hình kinh tế của các nước phương Tây.'
        },
        answer: 'A',
        explanation: 'Bài học kinh nghiệm xuyên suốt được Đảng nhấn mạnh là: Đổi mới phải luôn quán triệt quan điểm "dân là gốc", vì lợi ích của nhân dân, dựa vào nhân dân, phát huy vai trò làm chủ, tinh thần trách nhiệm, sức sáng tạo và mọi nguồn lực của nhân dân.'
      }
    ]
  }
};

QNA_TOPICS.all = {
  id: 'all',
  badge: 'Thử Thách Tổng Hợp',
  title: 'HÀNH TRÌNH DI SẢN SÔNG HƯƠNG & CÔNG CUỘC ĐỔI MỚI ĐẤT NƯỚC',
  stageTitle: 'BẮT BÀI DI SẢN & ĐỔI MỚI',
  stageSubtitle: 'Trọn bộ 15 câu hỏi kết hợp giữa Di sản Sông Hương xứ Huế và Hành trình Đổi mới đất nước.<br>Chọn đúng thẻ bài để chinh phục thử thách.',
  roundDurationMs: 48000,
  questions: [
    ...QNA_TOPICS.hue.questions,
    ...QNA_TOPICS.doimoi.questions
  ]
};

// =========================================
// 2. BỘ TỔNG HỢP ÂM THANH TRUYỀN THỐNG (WEB AUDIO API)
// =========================================
class TraditionalAudioEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.voiceAudio = null;
    this.folkTimer = null;
    this.isChanting = false;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Nhạc đệm dân gian ngũ cung (Đàn tranh + nhịp phách gõ mõ nhẹ)
  playDanTranhNote(freq, volume = 0.08, duration = 0.75) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    harmonic.type = 'sine';
    harmonic.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);

    osc.connect(gain);
    harmonic.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + duration + 0.05);
    harmonic.stop(now + duration + 0.05);
  }

  startFolkAccompaniment() {
    this.stopFolkAccompaniment();
    if (!this.enabled) return;

    // Âm giai ngũ cung Việt Nam (Hò - Xự - Xang - Xê - Cống - Líu)
    const pentatonic = [293.66, 349.23, 392.0, 440.0, 523.25, 587.33];
    const pattern = [0, 2, 3, 5, 3, 2, 1, 2, 4, 3, 2, 0];
    let step = 0;

    // Nhịp dạo đầu (gõ mõ + 3 tiếng đàn tranh)
    this.playMo(0.32);
    setTimeout(() => this.playDanTranhNote(pentatonic[0], 0.09, 0.9), 120);
    setTimeout(() => this.playDanTranhNote(pentatonic[2], 0.08, 0.9), 300);
    setTimeout(() => this.playDanTranhNote(pentatonic[3], 0.08, 1.0), 480);

    this.folkTimer = setInterval(() => {
      if (!this.enabled || !this.isChanting) {
        this.stopFolkAccompaniment();
        return;
      }
      const noteIdx = pattern[step % pattern.length];
      this.playDanTranhNote(pentatonic[noteIdx], 0.055, 0.85);
      if (step % 4 === 0) {
        this.playMo(0.14);
      }
      step++;
    }, 680);
  }

  stopFolkAccompaniment() {
    if (this.folkTimer) {
      clearInterval(this.folkTimer);
      this.folkTimer = null;
    }
  }

  stopChanting() {
    this.isChanting = false;
    this.stopFolkAccompaniment();
    if (this.voiceAudio) {
      this.voiceAudio.pause();
      this.voiceAudio.currentTime = 0;
      this.voiceAudio = null;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    const speakBtn = document.getElementById('btn-speak-question');
    if (speakBtn) speakBtn.textContent = 'Nghe Hô Câu Hỏi';
  }

  playMo(volume = 0.65) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(760, now);
    osc.frequency.exponentialRampToValueAtTime(390, now + 0.085);

    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.12);
  }

  playKeng() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const freqs = [587.33, 880, 1174.66];
    freqs.forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(f, now);

      gain.gain.setValueAtTime(0.35 / (idx + 1), now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.85);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.9);
    });
  }

  playSai() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(175, now);
    osc.frequency.exponentialRampToValueAtTime(92, now + 0.35);

    gain.gain.setValueAtTime(0.4, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.4);
  }

  playWin() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      const now = this.ctx.currentTime + i * 0.14;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.4, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.6);
    });
  }
}

const audioEngine = new TraditionalAudioEngine();

// =========================================
// 3. QUẢN LÝ TRẠNG THÁI CHUNG (APP STATE)
// =========================================
const appState = {
  currentTopic: 'hue',
  currentMode: 'stage3d',

  stage: {
    playerHutIndex: 1,
    hutScores: { 1: 0, 2: 0, 3: 0, 4: 0 },
    currentRound: 0,
    isWindowOpen: false,
    windowTimeout: null,
    correctCount: 0
  },

  quiz: {
    currentIndex: 0,
    answers: {},
    score: 0,
    streak: 0
  }
};

function getActiveTopic() {
  return QNA_TOPICS[appState.currentTopic] || QNA_TOPICS.hue;
}

// =========================================
// 4. CHUYỂN ĐỔI CHỦ ĐỀ & CHẾ ĐỘ TRẢI NGHIỆM
// =========================================
function switchTopic(topicId, scrollToStage = false) {
  if (!QNA_TOPICS[topicId]) return;
  appState.currentTopic = topicId;
  audioEngine.playMo();

  document.querySelectorAll('[data-topic-btn]').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-topic-btn') === topicId);
  });

  resetStage3DToStartScreen();
  initQuizMode();
  renderFlipCardsMode();

  if (scrollToStage) {
    const el = document.getElementById('trai-nghiem-stage');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function switchQnAMode(modeId) {
  appState.currentMode = modeId;
  audioEngine.playMo();

  document.querySelectorAll('[data-mode-btn]').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-mode-btn') === modeId);
  });

  document.querySelectorAll('.qna-mode-panel').forEach(panel => {
    panel.classList.toggle('active', panel.id === `panel-${modeId}`);
  });

  if (modeId === 'quiz') {
    renderQuizQuestion();
  } else if (modeId === 'flipcards') {
    renderFlipCardsMode();
  }
}

// =========================================
// 5. CHẾ ĐỘ 1: SÂN KHẤU 3D "BẮT BÀI GIÀNH CỜ"
// =========================================
function resetStage3DToStartScreen() {
  clearTimeout(appState.stage.windowTimeout);
  appState.stage.isWindowOpen = false;
  audioEngine.stopChanting();

  const topic = getActiveTopic();
  document.getElementById('stage-start-badge').textContent = topic.badge;
  document.getElementById('stage-start-title').textContent = topic.stageTitle;
  document.getElementById('stage-start-desc').innerHTML = topic.stageSubtitle;
  document.getElementById('stage-start-count').textContent = `${topic.questions.length} Lượt Thẻ Bài`;

  document.getElementById('screen-start').classList.add('active');
  document.getElementById('main-stage').classList.remove('active');
  document.getElementById('screen-win').classList.remove('active');
  document.getElementById('stage-exp-modal').classList.remove('active');
}

function initGame() {
  audioEngine.playMo();
  const topic = getActiveTopic();
  const totalQuestions = topic.questions.length;

  document.getElementById('screen-start').classList.remove('active');
  document.getElementById('screen-win').classList.remove('active');
  document.getElementById('main-stage').classList.add('active');
  document.getElementById('stage-exp-modal').classList.remove('active');

  appState.stage.playerHutIndex = Math.floor(Math.random() * 4) + 1;
  appState.stage.hutScores = { 1: 0, 2: 0, 3: 0, 4: 0 };
  appState.stage.currentRound = 0;
  appState.stage.correctCount = 0;

  let hutsHtml = '';
  for (let i = 1; i <= 4; i++) {
    const isPlayer = i === appState.stage.playerHutIndex ? 'is-player' : '';
    const hutName = i === appState.stage.playerHutIndex ? `Chòi ${i} (Bạn)` : `Chòi ${i}`;
    let flagsHtml = '';
    for (let f = 1; f <= totalQuestions; f++) {
      flagsHtml += `<div class="flag" id="flag-${i}-${f}" title="Cờ lượt ${f}"></div>`;
    }
    hutsHtml += `
      <div class="hut ${isPlayer}" id="hut-${i}">
        <div class="hut-name">${hutName}</div>
        <div class="flags">${flagsHtml}</div>
      </div>`;
  }
  document.getElementById('huts-container').innerHTML = hutsHtml;

  showToast(`Bạn được xếp vào Chòi số ${appState.stage.playerHutIndex}. Bắt đầu lượt 1.`, 2400);
  startStageRound(0);
}

function startStageRound(roundIndex) {
  const topic = getActiveTopic();
  const qData = topic.questions[roundIndex];
  if (!qData) {
    finishStageGame();
    return;
  }

  appState.stage.currentRound = roundIndex;
  document.getElementById('stage-exp-modal').classList.remove('active');

  document.getElementById('stage-hud-round').textContent = `Lượt ${roundIndex + 1} / ${topic.questions.length}`;
  document.getElementById('stage-hud-score').textContent = `Cờ của bạn: ${appState.stage.correctCount}`;
  document.getElementById('stage-q-topic').textContent = qData.topicLabel;
  document.getElementById('stage-q-tag').textContent = qData.cardTag;
  document.getElementById('stage-q-text').textContent = qData.question;

  const letters = ['A', 'B', 'C', 'D'];
  let cardsHtml = '';
  letters.forEach((letter, idx) => {
    const delay = (idx * 0.09).toFixed(2);
    cardsHtml += `
      <button type="button" class="card" id="stage-card-${letter}" data-card-letter="${letter}" style="animation-delay: ${delay}s;">
        <div class="card__top">
          <span class="card__letter">${letter}</span>
          <span class="card__tag">${qData.cardTag}</span>
        </div>
        <div class="card__content">${qData.options[letter]}</div>
        <div class="card__footer">Gõ mõ chọn thẻ ${letter}</div>
      </button>
    `;
  });
  const handEl = document.getElementById('player-hand');
  handEl.innerHTML = cardsHtml;
  handEl.querySelectorAll('.card').forEach(cardBtn => {
    cardBtn.addEventListener('click', () => {
      selectStageCard(cardBtn.getAttribute('data-card-letter'));
    });
  });

  openStageHitWindow(topic.roundDurationMs);
}

function openStageHitWindow(durationMs) {
  clearTimeout(appState.stage.windowTimeout);
  appState.stage.isWindowOpen = true;

  const progFill = document.getElementById('progress-fill');
  progFill.style.transition = 'none';
  progFill.style.width = '100%';

  setTimeout(() => {
    progFill.style.transition = `width ${durationMs}ms linear`;
    progFill.style.width = '0%';
  }, 40);

  appState.stage.windowTimeout = setTimeout(() => {
    handleStageTimeout();
  }, durationMs);
}

function stopStageTimer() {
  clearTimeout(appState.stage.windowTimeout);
  appState.stage.isWindowOpen = false;
  audioEngine.stopChanting();

  const progFill = document.getElementById('progress-fill');
  const computedWidth = window.getComputedStyle(progFill).width;
  progFill.style.transition = 'none';
  progFill.style.width = computedWidth;
}

function selectStageCard(selectedLetter) {
  if (!appState.stage.isWindowOpen) return;
  stopStageTimer();

  const topic = getActiveTopic();
  const qData = topic.questions[appState.stage.currentRound];
  const isCorrect = selectedLetter === qData.answer;

  ['A', 'B', 'C', 'D'].forEach(letter => {
    const cardEl = document.getElementById(`stage-card-${letter}`);
    if (!cardEl) return;
    cardEl.classList.add('disabled');
    if (letter === qData.answer) {
      cardEl.classList.add('correct');
    } else if (letter === selectedLetter && !isCorrect) {
      cardEl.classList.add('wrong');
    }
  });

  if (isCorrect) {
    audioEngine.playMo();
    setTimeout(() => audioEngine.playKeng(), 220);

    appState.stage.correctCount++;
    addFlagToHut(appState.stage.playerHutIndex);
    document.getElementById('stage-hud-score').textContent = `Cờ của bạn: ${appState.stage.correctCount}`;
    showToast(`Chính xác. Bắt đúng thẻ ${selectedLetter} - Giành cờ nheo vàng.`, 2600);
  } else {
    audioEngine.playSai();
    let aiHut;
    do {
      aiHut = Math.floor(Math.random() * 4) + 1;
    } while (aiHut === appState.stage.playerHutIndex);

    addFlagToHut(aiHut);
    showToast(`Chạm nhầm thẻ ${selectedLetter}. Chòi ${aiHut} đã cướp cờ.`, 2800);
  }

  showStageExplanationModal(isCorrect, selectedLetter, qData);
}

function handleStageTimeout() {
  if (!appState.stage.isWindowOpen) return;
  stopStageTimer();
  audioEngine.playMo();
  audioEngine.playSai();

  const topic = getActiveTopic();
  const qData = topic.questions[appState.stage.currentRound];

  ['A', 'B', 'C', 'D'].forEach(letter => {
    const cardEl = document.getElementById(`stage-card-${letter}`);
    if (!cardEl) return;
    cardEl.classList.add('disabled');
    if (letter === qData.answer) cardEl.classList.add('correct');
  });

  let aiHut;
  do {
    aiHut = Math.floor(Math.random() * 4) + 1;
  } while (aiHut === appState.stage.playerHutIndex);

  addFlagToHut(aiHut);
  showToast(`Hết giờ. Chòi ${aiHut} đã gõ mõ cướp cờ.`, 2800);
  showStageExplanationModal(false, null, qData);
}

function addFlagToHut(hutIndex) {
  appState.stage.hutScores[hutIndex]++;
  const flagCount = appState.stage.hutScores[hutIndex];
  const flagEl = document.getElementById(`flag-${hutIndex}-${flagCount}`);
  if (flagEl) {
    flagEl.classList.add('earned');
  }
}

function showStageExplanationModal(isCorrect, selectedLetter, qData) {
  const modal = document.getElementById('stage-exp-modal');
  const statusEl = document.getElementById('stage-exp-status');
  const bodyEl = document.getElementById('stage-exp-body');
  const nextBtn = document.getElementById('stage-exp-next-btn');

  if (isCorrect) {
    statusEl.innerHTML = `CHÍNH XÁC — Đáp án đúng: ${qData.answer}. ${qData.options[qData.answer]}`;
    statusEl.style.color = '#ffd966';
  } else if (selectedLetter === null) {
    statusEl.innerHTML = `HẾT GIỜ — Đáp án đúng là ${qData.answer}. ${qData.options[qData.answer]}`;
    statusEl.style.color = '#ffab91';
  } else {
    statusEl.innerHTML = `CHƯA ĐÚNG (Bạn chọn ${selectedLetter}) — Đáp án đúng: ${qData.answer}. ${qData.options[qData.answer]}`;
    statusEl.style.color = '#ffab91';
  }

  bodyEl.innerHTML = `<strong>Giải thích:</strong> ${qData.explanation}`;

  const topic = getActiveTopic();
  const isLast = appState.stage.currentRound + 1 >= topic.questions.length;
  nextBtn.textContent = isLast ? 'Xem Kết Quả Tới Bài' : 'Lượt Tiếp Theo';

  modal.classList.add('active');
}

function nextStageRound() {
  audioEngine.playMo();
  const topic = getActiveTopic();
  const nextIdx = appState.stage.currentRound + 1;
  if (nextIdx < topic.questions.length) {
    startStageRound(nextIdx);
  } else {
    finishStageGame();
  }
}

function finishStageGame() {
  document.getElementById('stage-exp-modal').classList.remove('active');
  document.getElementById('main-stage').classList.remove('active');

  const topic = getActiveTopic();
  const total = topic.questions.length;
  const score = appState.stage.correctCount;
  const ratio = score / total;

  const endScreen = document.getElementById('screen-win');
  const endTitle = document.getElementById('end-title');
  const endDesc = document.getElementById('end-desc');

  if (ratio >= 0.8) {
    audioEngine.playWin();
    endTitle.textContent = 'TỚI BÀI RỒI';
    endTitle.style.color = '#ffd966';
    endDesc.innerHTML = `Xuất sắc. Chòi số ${appState.stage.playerHutIndex} của bạn đã giành được <strong>${score}/${total} cờ nheo vàng</strong> (${Math.round(ratio * 100)}%). Bạn nắm rất vững kiến thức chủ đề <em>${topic.title}</em>.`;
  } else if (ratio >= 0.5) {
    audioEngine.playKeng();
    endTitle.textContent = 'KHÁ LẮM';
    endTitle.style.color = '#f5cf58';
    endDesc.innerHTML = `Chòi số ${appState.stage.playerHutIndex} của bạn giành được <strong>${score}/${total} cờ nheo vàng</strong> (${Math.round(ratio * 100)}%). Hãy thử sức thêm một ván để bắt trọn bộ thẻ bài.`;
  } else {
    audioEngine.playSai();
    endTitle.textContent = 'LỠ HẸN TỚI BÀI';
    endTitle.style.color = '#e0e0e0';
    endDesc.innerHTML = `Bạn đạt <strong>${score}/${total} cờ nheo vàng</strong>. Hãy xem lại phần giải thích và vào chòi chơi lại ván mới.`;
  }

  endScreen.classList.add('active');
}

function speakCurrentStageQuestion() {
  // Nếu đang hô thì bấm lần nữa để dừng
  if (audioEngine.isChanting) {
    audioEngine.stopChanting();
    showToast('Đã dừng giọng hô câu hỏi.', 1600);
    return;
  }

  const topic = getActiveTopic();
  const qData = topic.questions[appState.stage.currentRound];
  if (!qData) return;

  if (!audioEngine.enabled) {
    audioEngine.enabled = true;
    const soundBtn = document.getElementById('sound-toggle-btn');
    if (soundBtn) soundBtn.textContent = 'Âm thanh: Bật';
  }

  audioEngine.init();
  audioEngine.stopChanting();
  audioEngine.isChanting = true;

  const speakBtn = document.getElementById('btn-speak-question');
  if (speakBtn) speakBtn.textContent = 'Dừng Nghe Hô';

  // Phát bản thu giọng Việt dân gian kèm nhạc đệm ngũ cung
  const audioSrc = `assets/audio/${qData.id}.mp3`;
  const audio = new Audio(audioSrc);
  audio.volume = 1.0;
  audio.playbackRate = 0.94;
  audioEngine.voiceAudio = audio;

  audio.onplay = () => {
    audioEngine.startFolkAccompaniment();
    showToast('Đang hô câu hỏi bằng giọng Việt dân gian...', 2400);
  };

  audio.onended = () => {
    audioEngine.stopChanting();
  };

  audio.onerror = () => {
    // Dự phòng nghiêm ngặt: chỉ dùng giọng tiếng Việt thực sự nếu trình duyệt có, không bao giờ dùng giọng tiếng Anh
    audioEngine.stopFolkAccompaniment();
    if ('speechSynthesis' in window) {
      const voices = window.speechSynthesis.getVoices();
      const viVoice = voices.find(v => v.lang && v.lang.toLowerCase().startsWith('vi'));
      if (viVoice) {
        const textToRead = `Hò ơ... Lắng nghe câu hỏi: ${qData.question}. Thẻ A: ${qData.options.A}. Thẻ B: ${qData.options.B}. Thẻ C: ${qData.options.C}. Thẻ D: ${qData.options.D}.`;
        const utter = new SpeechSynthesisUtterance(textToRead);
        utter.voice = viVoice;
        utter.lang = 'vi-VN';
        utter.rate = 0.92;
        utter.pitch = 0.98;
        utter.onstart = () => audioEngine.startFolkAccompaniment();
        utter.onend = () => audioEngine.stopChanting();
        window.speechSynthesis.speak(utter);
        showToast('Đang hô câu hỏi bằng giọng Việt dân gian...', 2400);
        return;
      }
    }
    audioEngine.stopChanting();
    showToast('Không thể tải âm thanh giọng Việt lúc này. Vui lòng thử lại.', 2400);
  };

  audio.play().catch(() => {
    audioEngine.stopChanting();
    showToast('Vui lòng chạm lại nút Nghe Hô Câu Hỏi để phát âm thanh.', 2400);
  });
}

function showToast(msg, duration = 2600) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.innerHTML = msg;
  t.style.display = 'block';
  clearTimeout(t._hideTimer);
  t._hideTimer = setTimeout(() => {
    t.style.display = 'none';
  }, duration);
}

// =========================================
// 6. CHẾ ĐỘ 2: TRẮC NGHIỆM TƯƠNG TÁC HIỆN ĐẠI
// =========================================
function initQuizMode() {
  appState.quiz.currentIndex = 0;
  appState.quiz.answers = {};
  appState.quiz.score = 0;
  appState.quiz.streak = 0;
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const topic = getActiveTopic();
  const questions = topic.questions;
  const idx = appState.quiz.currentIndex;
  const qData = questions[idx];
  if (!qData) return;

  document.getElementById('quiz-topic-title').textContent = topic.title;
  document.getElementById('quiz-stat-score').textContent = `Điểm: ${appState.quiz.score}/${questions.length}`;
  document.getElementById('quiz-stat-streak').textContent = `Chuỗi đúng: ${appState.quiz.streak}`;

  let stepperHtml = '';
  questions.forEach((q, i) => {
    let cls = 'quiz-step-dot';
    if (i === idx) cls += ' active';
    const userAns = appState.quiz.answers[i];
    if (userAns) {
      cls += userAns === q.answer ? ' done-correct' : ' done-wrong';
    }
    stepperHtml += `<button type="button" class="${cls}" data-step-idx="${i}" aria-label="Câu ${i + 1}" title="Câu ${i + 1}"></button>`;
  });
  const stepperEl = document.getElementById('quiz-stepper');
  stepperEl.innerHTML = stepperHtml;
  stepperEl.querySelectorAll('.quiz-step-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      jumpToQuizQuestion(Number(dot.getAttribute('data-step-idx')));
    });
  });

  document.getElementById('quiz-q-meta').textContent = `${qData.topicLabel} | ${qData.cardTag}`;
  document.getElementById('quiz-q-title').textContent = qData.question;

  const existingAns = appState.quiz.answers[idx];
  let optionsHtml = '';
  ['A', 'B', 'C', 'D'].forEach(letter => {
    let btnCls = 'quiz-option-btn';
    let disabledAttr = '';
    if (existingAns) {
      disabledAttr = 'disabled';
      if (letter === qData.answer) {
        btnCls += ' is-correct';
      } else if (letter === existingAns && existingAns !== qData.answer) {
        btnCls += ' is-wrong';
      }
    }
    optionsHtml += `
      <button type="button" class="${btnCls}" data-opt-letter="${letter}" ${disabledAttr}>
        <span class="quiz-option-btn__key">${letter}</span>
        <span>${qData.options[letter]}</span>
      </button>
    `;
  });
  const optionsListEl = document.getElementById('quiz-options-list');
  optionsListEl.innerHTML = optionsHtml;
  optionsListEl.querySelectorAll('.quiz-option-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      selectQuizOption(btn.getAttribute('data-opt-letter'));
    });
  });

  const fbBox = document.getElementById('quiz-feedback-box');
  const fbTitle = document.getElementById('quiz-feedback-title');
  const fbText = document.getElementById('quiz-feedback-text');

  if (existingAns) {
    const isCorrect = existingAns === qData.answer;
    fbTitle.innerHTML = isCorrect
      ? `Chính xác — Đáp án đúng là ${qData.answer}.`
      : `Chưa chính xác (Bạn chọn ${existingAns}) — Đáp án đúng là ${qData.answer}.`;
    fbTitle.style.color = isCorrect ? '#1b8a4b' : '#c62828';
    fbText.innerHTML = `<strong>Giải thích:</strong> ${qData.explanation}`;
    fbBox.classList.add('active');
  } else {
    fbBox.classList.remove('active');
  }

  document.getElementById('quiz-prev-btn').disabled = idx === 0;
  const nextBtn = document.getElementById('quiz-next-btn');
  if (idx + 1 < questions.length) {
    nextBtn.textContent = 'Câu tiếp theo';
    nextBtn.onclick = () => jumpToQuizQuestion(idx + 1);
  } else {
    nextBtn.textContent = 'Làm lại bộ câu hỏi';
    nextBtn.onclick = () => initQuizMode();
  }
}

function selectQuizOption(letter) {
  const topic = getActiveTopic();
  const idx = appState.quiz.currentIndex;
  if (appState.quiz.answers[idx]) return;

  const qData = topic.questions[idx];
  appState.quiz.answers[idx] = letter;

  if (letter === qData.answer) {
    appState.quiz.score++;
    appState.quiz.streak++;
    audioEngine.playKeng();
  } else {
    appState.quiz.streak = 0;
    audioEngine.playSai();
  }

  renderQuizQuestion();
}

function jumpToQuizQuestion(index) {
  const topic = getActiveTopic();
  if (index < 0 || index >= topic.questions.length) return;
  audioEngine.playMo();
  appState.quiz.currentIndex = index;
  renderQuizQuestion();
}

// =========================================
// 7. CHẾ ĐỘ 3: THẺ BÀI 3D LẬT MỞ (3D FLIP FLASHCARDS)
// =========================================
function renderFlipCardsMode() {
  const topic = getActiveTopic();
  const grid = document.getElementById('flip-cards-grid');
  if (!grid) return;

  let html = '';
  topic.questions.forEach(q => {
    html += `
      <div class="flip-card" role="button" tabindex="0">
        <div class="flip-card__inner">
          <div class="flip-card__face flip-card__front">
            <div class="flip-card__badge">
              <span>${q.topicLabel}</span>
              <span>${q.cardTag}</span>
            </div>
            <div class="flip-card__q">${q.question}</div>
            <div class="flip-card__options-mini">
              <div><strong>A.</strong> ${q.options.A}</div>
              <div><strong>B.</strong> ${q.options.B}</div>
              <div><strong>C.</strong> ${q.options.C}</div>
              <div><strong>D.</strong> ${q.options.D}</div>
            </div>
            <div class="flip-card__hint">Nhấp để lật thẻ xem đáp án</div>
          </div>
          <div class="flip-card__face flip-card__back">
            <div class="flip-card__badge">
              <span>ĐÁP ÁN ĐÚNG</span>
              <span>${q.topicLabel}</span>
            </div>
            <div class="flip-card__answer">Đáp án ${q.answer}: ${q.options[q.answer]}</div>
            <div class="flip-card__exp"><strong>Giải thích:</strong> ${q.explanation}</div>
            <div class="flip-card__hint flip-card__hint--back">Nhấp để quay lại mặt câu hỏi</div>
          </div>
        </div>
      </div>
    `;
  });

  grid.innerHTML = html;
  grid.querySelectorAll('.flip-card').forEach(cardEl => {
    cardEl.addEventListener('click', () => toggleFlipCard(cardEl));
    cardEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleFlipCard(cardEl);
      }
    });
  });
}

function toggleFlipCard(cardEl) {
  audioEngine.playMo();
  cardEl.classList.toggle('flipped');
}

// =========================================
// 8. SCROLL-DRIVEN MORPH ENGINE (HIỆU ỨNG MORPH KHI LƯỚT XUỐNG)
// =========================================
const MORPH_SHAPES = [
  {
    radius: '40px 120px 40px 120px',
    clip: 'inset(0% 0% 0% 0% round 40px 120px 40px 120px)'
  },
  {
    radius: '120px 32px 120px 32px',
    clip: 'inset(2% 1% 2% 1% round 120px 32px 120px 32px)'
  },
  {
    radius: '160px 160px 28px 28px',
    clip: 'inset(1% 2% 1% 2% round 160px 160px 28px 28px)'
  },
  {
    radius: '24px 24px 96px 24px',
    clip: 'inset(0% 0% 0% 0% round 24px 24px 96px 24px)'
  }
];

function activateMorphChapter(index) {
  const safeIdx = Math.max(0, Math.min(index, MORPH_SHAPES.length - 1));
  const stageFrame = document.getElementById('morph-stage-frame');
  const slides = document.querySelectorAll('.morph-slide');
  const chapters = document.querySelectorAll('.morph-chapter');
  const steps = document.querySelectorAll('.morph-progress-step');

  if (stageFrame) {
    const shape = MORPH_SHAPES[safeIdx];
    stageFrame.style.setProperty('--morph-radius', shape.radius);
    stageFrame.style.setProperty('--morph-clip', shape.clip);
  }

  slides.forEach((s, i) => s.classList.toggle('active', i === safeIdx));
  chapters.forEach((c, i) => c.classList.toggle('active', i === safeIdx));
  steps.forEach((st, i) => st.classList.toggle('active', i === safeIdx));
}

function scrollToMorphChapter(index) {
  const chapters = document.querySelectorAll('.morph-chapter');
  if (chapters[index]) {
    chapters[index].scrollIntoView({ behavior: 'smooth', block: 'center' });
    activateMorphChapter(index);
  }
}

function initScrollMorphEngine() {
  // 1) Scroll-Reveal Morph với ngưỡng an toàn + fallback
  const revealEls = document.querySelectorAll('.morph-reveal');
  function revealVisibleNow() {
    revealEls.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        el.classList.add('is-visible');
      }
    });
  }

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, { threshold: 0.02, rootMargin: '0px 0px -20px 0px' });

    revealEls.forEach(el => revealObserver.observe(el));
    revealVisibleNow();
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  // 2) Scroll-Driven Sticky Morph cho 4 chặng lịch sử Đổi mới
  const chapters = document.querySelectorAll('.morph-chapter');
  const stageFrame = document.getElementById('morph-stage-frame');
  if (chapters.length === 0) return;

  let activeChapter = 0;
  activateMorphChapter(0);

  let ticking = false;
  function onScrollMorph() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      revealVisibleNow();
      const viewportMid = window.innerHeight * 0.48;
      let closestIdx = activeChapter;
      let closestDist = Infinity;

      chapters.forEach((chap, idx) => {
        const rect = chap.getBoundingClientRect();
        const chapMid = rect.top + rect.height / 2;
        const dist = Math.abs(chapMid - viewportMid);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });

      if (closestIdx !== activeChapter) {
        activeChapter = closestIdx;
        activateMorphChapter(activeChapter);
      }

      if (stageFrame) {
        const section = document.getElementById('hanh-trinh-morph');
        if (section) {
          const sRect = section.getBoundingClientRect();
          const progress = Math.max(0, Math.min(1, -sRect.top / Math.max(1, sRect.height - window.innerHeight)));
          const subtleScale = 0.97 + Math.sin(progress * Math.PI) * 0.04;
          stageFrame.style.setProperty('--morph-scale', subtleScale.toFixed(4));
        }
      }

      ticking = false;
    });
  }

  window.addEventListener('scroll', onScrollMorph, { passive: true });
}

// =========================================
// 8.5 ĐỒNG BỘ THANH ĐIỀU HƯỚNG DƯỚI TRÊN ĐIỆN THOẠI (MOBILE BOTTOM NAV)
// =========================================
function initMobileBottomNavSync() {
  const navItems = document.querySelectorAll('.mobile-bottom-nav__item');
  if (!navItems.length) return;

  const sections = ['trai-nghiem-stage', 'hanh-trinh-morph', 'longform-section', 'tu-lieu-hinh-anh']
    .map(id => document.getElementById(id))
    .filter(Boolean);

  function setActive(sectionId) {
    navItems.forEach(item => {
      item.classList.toggle('active', item.getAttribute('data-mobile-nav') === sectionId);
    });
  }

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      setActive(item.getAttribute('data-mobile-nav'));
    });
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      });
    }, { rootMargin: '-30% 0px -55% 0px', threshold: 0.01 });

    sections.forEach(sec => observer.observe(sec));
  }
}

// =========================================
// 9. KHỞI TẠO SỰ KIỆN & PHÍM TẮT (ZERO INLINE HANDLERS)
// =========================================
document.addEventListener('DOMContentLoaded', () => {
  resetStage3DToStartScreen();
  initQuizMode();
  renderFlipCardsMode();
  initScrollMorphEngine();
  initMobileBottomNavSync();

  // Bind Topic & Mode Toolbar Tabs
  document.querySelectorAll('[data-topic-btn]').forEach(btn => {
    btn.addEventListener('click', () => switchTopic(btn.getAttribute('data-topic-btn')));
  });
  document.querySelectorAll('[data-mode-btn]').forEach(btn => {
    btn.addEventListener('click', () => switchQnAMode(btn.getAttribute('data-mode-btn')));
  });
  document.querySelectorAll('[data-jump-topic]').forEach(btn => {
    btn.addEventListener('click', () => switchTopic(btn.getAttribute('data-jump-topic'), true));
  });
  document.querySelectorAll('[data-morph-step]').forEach(btn => {
    btn.addEventListener('click', () => scrollToMorphChapter(Number(btn.getAttribute('data-morph-step'))));
  });

  // Bind Stage 3D & Quiz Control Buttons
  const bindClick = (id, fn) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', fn);
  };
  bindClick('btn-start-game', initGame);
  bindClick('btn-replay-game', initGame);
  bindClick('btn-speak-question', speakCurrentStageQuestion);
  bindClick('btn-reset-stage', resetStage3DToStartScreen);
  bindClick('stage-exp-next-btn', nextStageRound);
  bindClick('btn-switch-to-quiz', () => switchQnAMode('quiz'));
  bindClick('quiz-prev-btn', () => jumpToQuizQuestion(appState.quiz.currentIndex - 1));

  const soundBtn = document.getElementById('sound-toggle-btn');
  if (soundBtn) {
    soundBtn.addEventListener('click', () => {
      audioEngine.enabled = !audioEngine.enabled;
      soundBtn.textContent = audioEngine.enabled ? 'Âm thanh: Bật' : 'Âm thanh: Tắt';
      if (audioEngine.enabled) {
        audioEngine.playMo();
      } else {
        audioEngine.stopChanting();
      }
    });
  }

  const openDrawerBtn = document.getElementById('hamburger-open-btn');
  const closeDrawerBtn = document.getElementById('hamburger-close-btn');
  const drawerOverlay = document.getElementById('mobile-drawer-overlay');

  if (openDrawerBtn && drawerOverlay) {
    openDrawerBtn.addEventListener('click', () => drawerOverlay.classList.add('open'));
  }
  if (closeDrawerBtn && drawerOverlay) {
    closeDrawerBtn.addEventListener('click', () => drawerOverlay.classList.remove('open'));
  }
  if (drawerOverlay) {
    drawerOverlay.addEventListener('click', (e) => {
      if (e.target === drawerOverlay) drawerOverlay.classList.remove('open');
    });
    drawerOverlay.querySelectorAll('.mobile-drawer__link').forEach(link => {
      link.addEventListener('click', () => drawerOverlay.classList.remove('open'));
    });
  }

  window.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
    const keyMap = { '1': 'A', '2': 'B', '3': 'C', '4': 'D', 'a': 'A', 'b': 'B', 'c': 'C', 'd': 'D' };
    const letter = keyMap[e.key.toLowerCase()];
    if (letter) {
      if (appState.currentMode === 'stage3d' && appState.stage.isWindowOpen) {
        selectStageCard(letter);
      } else if (appState.currentMode === 'quiz') {
        selectQuizOption(letter);
      }
    }
  });
});
