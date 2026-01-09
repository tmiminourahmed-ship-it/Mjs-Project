const mongoose = require('mongoose');

const invLoisirJeunesse = new mongoose.Schema({
  name: { type: String, required: true }, // اسم المستثمر
  lastName: { type: String, required: true }, // لقب المستثمر
  birthDate: { type: Date, required: true }, // تاريخ الولادة
  local: { type: String, required: true }, // مكان الولادة
  idCin: { type: String, required: true, unique: true }, // رقم الهوية
  localCin: { type: String, required: true }, // مكان إصدار الهوية
  dateCin: { type: Date, required: true }, // تاريخ إصدار الهوية
  personalAddress: { type: String, required: true }, // العنوان الشخصي
  educLevel: { type: String, required: true }, // المستوى التعليمي
  lastCertificate: { type: String, required: false }, // الشهادة الأخيرة الحاصلة عليها
  activitySeniority: { type: Number, required: false }, // الأقدمية في تعاطي النشاط (بالسنوات)

  // خاصيات المشروع الترفيهي
  characOfProject: {
    components: 
      {
        type: String,
        enum: [
            'فضاءات الترفيه و الهواء الطلق و العروض',
            'فضاءات الترفيهيه الرياضية',
            'فضاء الانشطة الخدماتية',
            'فضاءات الانشطة الثقافية و الفنية و العلمية',
        ],
        required: true,
      },
      component1: { type: String, required: false }, // فضاءات الترفيه و الهواء الطلق و العروض
      component2: { type: String, required: false }, // فضاءات الترفيهيه الرياضية
      component3: { type: String, required: false }, // فضاء الانشطة الخدماتية
      component4: { type: String, required: false }, // فضاءات الانشطة الثقافية و الفنية و العلمية
  },
  
  // طبيعة المشروع
  NatureProject: {
    type: String,
    enum: [
      'إحداث',
      'تسوية وضعية قديمة',
      'توسيع',
    ],
    required: true,
  },

  // عدد مواطن الشغل المؤملة
  expectedJobOpportunities: {
    degreeHolders: { type: Number, required: false }, // من حاملي الشهادة العلمية
    others: { type: Number, required: false }, // آخرين
  },

  // مدير المؤسسة
  institutionDirector: {
    nameD: { type: String, required: true },
    lastNameD: { type: String, required: true },
    idCinD: { type: String, required: true, unique: true }, // رقم الهوية
    localCinD: { type: String, required: true }, // مكان إصدار الهوية
    dateCinD: { type: Date, required: true }, // تاريخ إصدار الهوية
    educLevelD: { type: String, required: true }, // المستوى التعليمي
    lastCertificate: { type: String, required: false }, // الشهادة الأخيرة الحاصلة عليها
  },

  // بيانات عن الاستثمار والتمويل
  investmentAndFunding: [
    {
      type: {
        type: String,
        enum: ['الأرض', 'البناءات', 'التهيئة', 'التجهيز', 'المعدات', 'مصاريف مختلفة'],
        required: true,
      },
      // Fields for 'الأرض'
      amountE: { type: Number, required: function() { return this.type === 'الأرض'; } }, // المبلغ للأرض
      sourceE: { type: String, required: function() { return this.type === 'الأرض'; } }, // مصدر التمويل للأرض
      notesE: { type: String, required: function() { return this.type === 'الأرض'; } }, // الملاحظات للأرض
  
      // Fields for 'البناءات'
      amountB: { type: Number, required: function() { return this.type === 'البناءات'; } }, // المبلغ للبناءات
      sourceB: { type: String, required: function() { return this.type === 'البناءات'; } }, // مصدر التمويل للبناءات
      notesB: { type: String, required: function() { return this.type === 'البناءات'; } }, // الملاحظات للبناءات
  
      // Fields for 'التهيئة'
      amountC: { type: Number, required: function() { return this.type === 'التهيئة'; } }, // المبلغ للتهيئة
      sourceC: { type: String, required: function() { return this.type === 'التهيئة'; } }, // مصدر التمويل للتهيئة
      notesC: { type: String, required: function() { return this.type === 'التهيئة'; } }, // الملاحظات للتهيئة
  
      // Fields for 'التجهيز'
      amountD: { type: Number, required: function() { return this.type === 'التجهيز'; } }, // المبلغ للتجهيز
      sourceD: { type: String, required: function() { return this.type === 'التجهيز'; } }, // مصدر التمويل للتجهيز
      notesD: { type: String, required: function() { return this.type === 'التجهيز'; } }, // الملاحظات للتجهيز
  
      // Fields for 'المعدات'
      amountF: { type: Number, required: function() { return this.type === 'المعدات'; } }, // المبلغ للمعدات
      sourceF: { type: String, required: function() { return this.type === 'المعدات'; } }, // مصدر التمويل للمعدات
      notesF: { type: String, required: function() { return this.type === 'المعدات'; } }, // الملاحظات للمعدات
  
      // Fields for 'مصاريف مختلفة'
      amountG: { type: Number, required: function() { return this.type === 'مصاريف مختلفة'; } }, // المبلغ للمصاريف المختلفة
      sourceG: { type: String, required: function() { return this.type === 'مصاريف مختلفة'; } }, // مصدر التمويل للمصاريف المختلفة
      notesG: { type: String, required: function() { return this.type === 'مصاريف مختلفة'; } }, // الملاحظات للمصاريف المختلفة
    }
  ],
  

}, { timestamps: true });

module.exports = mongoose.model('InvLoisir', invLoisirJeunesse);
