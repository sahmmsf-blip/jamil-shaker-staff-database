/* قاعدة بيانات الإداريين والمعلمين — مدرسة جميل شاكر الثانوية الشاملة للبنين
   الإعدادات والقوائم المشتركة + بناء ملف المديرية */
(function (root) {
  const CONFIG = {
    SUPABASE_URL: 'https://seoevtzbaiuyyfngygrs.supabase.co',
    SUPABASE_KEY: 'sb_publishable_NBPWcKdwQekQSvYMoSfk3g_1h9hPDuL',
    SCHOOL_NO: '110195',
    SCHOOL_NAME: 'جميل شاكر الثانويه للبنين',
    GAP_ROWS: 4
  };

  // القوائم كما وردت في نموذج المديرية
  const LISTS = {
    jobs: ['مدير مدرسة', 'مدير مدرسة (مكلف)', 'مساعد', 'مساعد (مكلف)', 'سكرتير / امين لوازم', 'سكرتير / امين لوازم (مكلف)',
      'قيم مختبر/علوم', 'قيم مختبر/علوم (مكلف)', 'قيم مختبر/حاسوب', 'قيم مختبر/حاسوب (مكلف)', 'امين مكتبة', 'امين مكتبة (مكلف)',
      'مرشد', 'مرشد (مكلف)', 'محاسب', 'محاسب (مكلف)', 'امين مستودع', 'امين مستودع (مكلف)', 'ممرض', 'مأمور تصوير', 'مأمور مقسم',
      'مستخدم', 'حارس نهاري', 'حارس ليلي', 'حارس ليلي (مكلف)',
      'معلم', 'معلم اضافي', 'معلم(BTEC)', 'معلم صف', 'معلم رياض أطفال', 'معلم مساند', 'معلم مشغل'],
    gender: ['ذكر', 'انثى'],
    marital: ['اعزب', 'متزوج', 'مطلق', 'ارمل'],
    category: ['الأولى', 'الثانية', 'الثالثة'],
    degree: ['خاصة', 'الأولى', 'الثانية', 'الثالثة', 'الرابعة', 'الخامسة', 'السادسة', 'السابعة', 'فئة ثالثة'],
    rank: ['معلم مساعد / مساند تربوي', 'معلم / إداري', 'معلم أول / إداري أول', 'معلم خبير / اداري خبير', 'معلم قائد / اداري قائد'],
    qual: ['دون الثانوية', 'الثانوية العامة', 'دبلوم كلية مجتمع (سنة)', 'دبلوم كلية مجتمع (سنتين)', 'بكالوريوس'],
    postQual: ['دبلوم عالي (سنة)', 'دبلوم عالي (سنتين)', 'دبلوم مهني', 'دبلوم عالي', 'ماجستر', 'دكتوراة'],
    yesNo: ['نعم', 'لا'],
    surplusReasons: ['زائد على التشكيلات', 'تعيين حالة انسانية مرضية', 'حالة مرضية'],
    zeroLoadReasons: ['موكل بمهام أخرى', 'مرضي'],
    // ترتيب المباحث: مزيج من شهادات الرابع والتاسع والثاني عشر
    subjects: ['التربية الإسلامية', 'اللغة العربية', 'اللغة الإنجليزية', 'الرياضيات', 'الدراسات الاجتماعية', 'التاريخ', 'الجغرافيا',
      'التربية الوطنية والمدنية', 'العلوم', 'العلوم الحياتية', 'الكيمياء', 'الفيزياء', 'علوم الأرض والبيئة',
      'التربية الفنية والموسيقية والمسرحية', 'التربية الرياضية', 'التربية المهنية', 'المهارات الرقمية', 'الثقافة المالية',
      'BTEC', 'معلم صف', 'رياض الأطفال', 'تعليم مساند'],
    // المحافظات ومناطقها (يختار «أخرى» ليكتب منطقة غير موجودة)
    areas: {
      'العاصمة': ['وادي السير', 'البيادر', 'الصويفية', 'أم السماق', 'خلدا', 'تلاع العلي', 'دابوق', 'الجبيهة', 'صويلح', 'أم أذينة',
        'الرابية', 'عبدون', 'الدوار السابع', 'مرج الحمام', 'ناعور', 'عراق الأمير', 'بدر الجديدة', 'الجويدة', 'القويسمة', 'أبو علندا',
        'اليادودة', 'خريبة السوق', 'المقابلين', 'طبربور', 'ماركا', 'أبو نصير', 'شفا بدران', 'الجبيهة', 'جبل عمان', 'جبل الحسين',
        'جبل النزهة', 'جبل النصر', 'الأشرفية', 'الهاشمي الشمالي', 'الشميساني', 'العبدلي', 'رأس العين', 'الياسمين', 'ضاحية الرشيد',
        'الكرسي', 'البنيات', 'حي نزال', 'سحاب', 'الموقر', 'الجيزة', 'أم قصير', 'أم البساتين', 'وسط البلد'],
      'البلقاء': ['السلط', 'عين الباشا', 'البقعة', 'الفحيص', 'ماحص', 'صافوط', 'دير علا', 'الشونة الجنوبية', 'زي', 'عيرا ويرقا', 'أم جوزة'],
      'الزرقاء': ['الزرقاء', 'الزرقاء الجديدة', 'الرصيفة', 'الهاشمية', 'الضليل', 'الأزرق', 'بيرين', 'عوجان', 'جبل طارق'],
      'مادبا': ['مادبا', 'ذيبان', 'ماعين', 'جرينة', 'مليح', 'الفيصلية'],
      'إربد': ['إربد', 'الرمثا', 'الحصن', 'إيدون', 'الكورة', 'بني كنانة', 'الأغوار الشمالية', 'المزار الشمالي', 'الطيبة', 'الوسطية'],
      'المفرق': ['المفرق', 'البادية الشمالية', 'الخالدية', 'صبحا', 'رحاب', 'بلعما'],
      'جرش': ['جرش', 'سوف', 'ساكب', 'برما', 'المصطبة', 'الكتة'],
      'عجلون': ['عجلون', 'كفرنجة', 'عنجرة', 'عين جنا', 'صخرة'],
      'الكرك': ['الكرك', 'مؤتة', 'المزار الجنوبي', 'القصر', 'الأغوار الجنوبية', 'فقوع', 'عي', 'القطرانة'],
      'الطفيلة': ['الطفيلة', 'بصيرا', 'الحسا', 'العيص'],
      'معان': ['معان', 'الشوبك', 'وادي موسى (البتراء)', 'الحسينية', 'الجفر'],
      'العقبة': ['العقبة', 'القويرة', 'وادي عربة']
    }
  };
  LISTS.governorates = Object.keys(LISTS.areas);
  Object.keys(LISTS.areas).forEach(g => { LISTS.areas[g] = [...new Set(LISTS.areas[g])]; });

  const TEACHER_FROM = LISTS.jobs.indexOf('معلم');
  const isAdminJob = (j) => { const i = LISTS.jobs.indexOf(j); return i >= 0 && i < TEACHER_FROM; };
  // المعلم الذي نصابه صفر يُعامل كزائد
  const isZero = (d) => !isAdminJob(d.job) && String(d.load) === '0';
  const isSurplus = isZero; // ورقة الزوائد = من نصابه صفر فقط

  async function rpc(name, args) {
    const r = await fetch(CONFIG.SUPABASE_URL + '/rest/v1/rpc/' + name, {
      method: 'POST',
      headers: { apikey: CONFIG.SUPABASE_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify(args || {})
    });
    if (!r.ok) throw new Error('network ' + r.status);
    return r.json();
  }

  const subjIndex = (s) => { const i = LISTS.subjects.indexOf(s); return i < 0 ? 999 : i; };
  const fullName = (d) => [d.first_name, d.father_name, d.grand_name, d.family_name].filter(Boolean).join(' ');
  const ar = new Intl.Collator('ar');

  /* الترتيب: الإداريون حسب ترتيب المسميات، ثم المعلمون حسب المبحث الأساسي.
     يرجع مجموعات [{title, items}] */
  function groupForSheet(list) {
    const admins = list.filter(d => isAdminJob(d.job));
    const teachers = list.filter(d => !isAdminJob(d.job));
    admins.sort((a, b) => LISTS.jobs.indexOf(a.job) - LISTS.jobs.indexOf(b.job) || ar.compare(fullName(a), fullName(b)));
    const groups = [];
    if (admins.length) groups.push({ title: 'الإداريون', items: admins });
    const bySubj = {};
    teachers.forEach(t => { const s = t.main_subject || 'غير محدد'; (bySubj[s] = bySubj[s] || []).push(t); });
    Object.keys(bySubj).sort((a, b) => subjIndex(a) - subjIndex(b) || ar.compare(a, b)).forEach(s => {
      bySubj[s].sort((a, b) => ar.compare(fullName(a), fullName(b)));
      groups.push({ title: s, items: bySubj[s] });
    });
    return groups;
  }

  function subjectsText(d) {
    const all = [d.main_subject].concat(d.other_subjects || []).filter(Boolean);
    return [...new Set(all)].join('، ');
  }

  function loadText(d) {
    if (String(d.load) === '0') {
      return '0 - ' + (d.zero_reason || '') + (d.zero_details ? ' (' + d.zero_details + ')' : '');
    }
    return d.load === undefined || d.load === null || d.load === '' ? '' : Number(d.load);
  }

  // قيم الأعمدة B..AD
  function rowValues(d, sheet) {
    const v = {
      B: CONFIG.SCHOOL_NO, C: CONFIG.SCHOOL_NAME, D: d.job, E: d.first_name, F: d.father_name, G: d.grand_name, H: d.family_name,
      I: d.ministry_no, J: d.national_id, K: d.gender, L: d.marital, M: d.category, N: d.degree, O: d.rank,
      P: d.appoint_date ? d.appoint_date.split('-').reverse().join('/') : '', Q: d.service_years,
      R: isAdminJob(d.job) ? d.exp_days : '', S: isAdminJob(d.job) ? d.exp_months : '', T: isAdminJob(d.job) ? d.exp_years : '',
      U: d.qual, V: d.qual_spec, W: d.post_qual, X: d.post_qual_spec, Y: d.edu_qual, Z: d.edu_qual_name,
      AA: d.mobile, AB: d.address
    };
    if (sheet === 1) {
      v.AC = isAdminJob(d.job) && (d.load === '' || d.load == null) ? '' : loadText(d);
      v.AD = isAdminJob(d.job) && !d.main_subject ? '' : subjectsText(d);
    } else {
      // ورقة الزوائد (نصاب صفر): السبب في «سبب الزيادة»، والحالة المرضية في عمودها
      if (d.zero_reason === 'مرضي') { v.AC = 'نصاب صفر - مرضي'; v.AD = d.zero_details || ''; }
      else { v.AC = 'نصاب صفر - ' + (d.zero_reason || '') + (d.zero_details ? ' (' + d.zero_details + ')' : ''); v.AD = ''; }
    }
    return v;
  }

  /* ---------- كتابة القيم داخل ملف النموذج نفسه (بدون المساس بالتنسيق والقوائم) ---------- */
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const numLike = (v) => typeof v === 'number' || (/^\d{1,4}$/.test(String(v)));

  function setCell(xml, ref, value) {
    const re = new RegExp('<c r="' + ref + '"([^>]*?)(/>|>[\\s\\S]*?</c>)');
    return xml.replace(re, (m, attrs) => {
      const a = attrs.replace(/\s*t="[^"]*"/, '').replace(/\s*\/$/, '');
      if (value === '' || value === null || value === undefined) return '<c r="' + ref + '"' + a + '/>';
      if (numLike(value)) return '<c r="' + ref + '"' + a + '><v>' + Number(value) + '</v></c>';
      return '<c r="' + ref + '"' + a + ' t="inlineStr"><is><t xml:space="preserve">' + esc(value) + '</t></is></c>';
    });
  }
  function showRow(xml, r) {
    return xml.replace(new RegExp('(<row r="' + r + '"[^>]*?)\\s*hidden="1"'), '$1');
  }
  const COLS = ['B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z', 'AA', 'AB', 'AC', 'AD'];
  const MAX_ROW = 330;

  function fillSheet(xml, groups, sheetNo, gap) {
    // خريطة: رقم الصف -> القيم
    const plan = {};
    let r = 2, n = 0;
    groups.forEach((g, gi) => {
      if (gi > 0) r += gap;
      g.items.forEach(d => {
        if (r > MAX_ROW) return;
        n++;
        const vals = rowValues(d, sheetNo); vals.A = n;
        plan[r] = vals; r++;
      });
    });
    const lastRow = r - 1;
    // تنسيق افتراضي لكل عمود (من صفوف البيانات الأولى) لاستعماله عند غياب الخلية
    const colStyle = {};
    const sample = (xml.match(/<row r="(?:2|3|4|5)"[^>]*>[\s\S]*?<\/row>/g) || []).join('');
    sample.replace(/<c r="([A-Z]+)\d+"([^>]*?)(?:\/>|>)/g, (m, col, at) => {
      const s = (at.match(/s="(\d+)"/) || [])[1]; if (s && !colStyle[col]) colStyle[col] = s; return m;
    });
    const colNum = (c) => c.split('').reduce((t, ch) => t * 26 + ch.charCodeAt(0) - 64, 0);
    const WANT = ['A'].concat(COLS);

    xml = xml.replace(/<row r="(\d+)"([^>]*?)(?:\/>|>([\s\S]*?)<\/row>)/g, (rowXml, rnS, rowAttrs, inner) => {
      const rn = Number(rnS);
      if (rn < 2 || rn > MAX_ROW) return rowXml;
      const vals = plan[rn];
      if (!vals && rn > 101) {
        // صفوف الفراغ بين المباحث بعد الصف 101 تُظهر أيضاً
        return rn <= lastRow ? showRow(rowXml, rn) : rowXml;
      }
      const cells = [];
      (inner || '').replace(/<c r="([A-Z]+)\d+"[^>]*?(?:\/>|>[\s\S]*?<\/c>)/g, (cx, col) => { cells.push({ col, xml: cx }); return cx; });
      const have = new Set(cells.map(c => c.col));
      WANT.forEach(col => {
        if (!have.has(col)) cells.push({ col, xml: '<c r="' + col + rn + '"' + (colStyle[col] ? ' s="' + colStyle[col] + '"' : '') + '/>' });
      });
      cells.forEach(c => {
        if (WANT.includes(c.col)) {
          const v = vals ? vals[c.col] : '';
          c.xml = setCell(c.xml, c.col + rn, v === undefined || v === null ? '' : v);
        }
      });
      cells.sort((p, q) => colNum(p.col) - colNum(q.col));
      let attrs = rowAttrs;
      if (vals && rn > 101) attrs = attrs.replace(/\s*hidden="1"/, '');
      return '<row r="' + rn + '"' + attrs + '>' + cells.map(c => c.xml).join('') + '</row>';
    });
    return { xml, rows: n, lastRow };
  }

  /* يبني ملف المديرية: templateBuffer = محتوى template.xlsx ، list = بيانات الاستجابات */
  async function buildWorkbook(JSZip, templateBuffer, list, opts) {
    opts = opts || {};
    const zip = await JSZip.loadAsync(templateBuffer);
    const p1 = 'xl/worksheets/sheet1.xml', p2 = 'xl/worksheets/sheet2.xml';
    let s1 = await zip.file(p1).async('string');
    let s2 = await zip.file(p2).async('string');
    // الزوائد (ومن نصابه صفر) في ورقة الزوائد فقط
    const main = list.filter(d => !isSurplus(d));
    const r1 = fillSheet(s1, groupForSheet(main), 1, CONFIG.GAP_ROWS);
    const surplus = list.filter(isSurplus);
    const r2 = fillSheet(s2, groupForSheet(surplus), 2, CONFIG.GAP_ROWS);
    zip.file(p1, r1.xml); zip.file(p2, r2.xml);
    // إجبار Excel على إعادة الحساب وعدم استخدام نسخة مخزنة
    let wb = await zip.file('xl/workbook.xml').async('string');
    wb = wb.replace(/<calcPr([^>]*)\/>/, (m, a) => '<calcPr' + a.replace(/\s*fullCalcOnLoad="[^"]*"/, '') + ' fullCalcOnLoad="1"/>');
    zip.file('xl/workbook.xml', wb);
    const out = await zip.generateAsync({ type: opts.type || 'blob', compression: 'DEFLATE',
      mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    return { file: out, main: r1.rows, surplus: r2.rows, lastRow: r1.lastRow };
  }

  root.SDB = { CONFIG, LISTS, isAdminJob, isZero, isSurplus, rpc, fullName, groupForSheet, buildWorkbook, subjectsText, loadText };
})(typeof window !== 'undefined' ? window : globalThis);
