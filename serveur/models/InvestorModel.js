  const mongoose = require('mongoose');

  const stateEnum = [
    "أريانة", "باجة", "بن عروس", "بنزرت", "قابس", "قفصة", "جندوبة", 
    "القيروان", "القصرين", "قبلي", "الكاف", "مدنين", "المهدية", 
    "منوبة", "المنستير", "نابل", "صفاقس", "سيدي بوزيد", "سليانة", 
    "سوسة", "تطاوين", "توزر", "تونس", "زغوان"
  ];

  const investorSchema = new mongoose.Schema(
    {
      name: { type: String, required: true }, // اسم المستثمر
      lastName: { type: String, required: true }, // لقب المستثمر
      birthDate: { type: Date, required: true }, // تاريخ الولادة
      local: { type: String, required: true }, // مكان الولادة
      idCin: { type: String, required: true}, // رقم الهوية
      localCin: { type: String, required: true }, // مكان إصدار الهوية
      dateCin: { type: Date, required: true }, // تاريخ إصدار الهوية
      personalAddress: { type: String, required: true }, // العنوان الشخصي
      educLevel: { type: String, required: true }, // المستوى التعليمي
      lastCertificate: { type: String, required: false }, // الشهادة الأخيرة الحاصلة عليها
      activitySeniority: { type: Number, required: false }, // الأقدمية في تعاطي النشاط (بالسنوات)
      // ا-الموسسة الشبابية الخاصة
      PrivateInstitution: {  
        institutionType: {
          type: String,
          enum: ['فضاء إقامة وتغذية', 'فضاء تخييم', 'فضاء تنشيط'], // Types d'institutions
          required: true,
        },
        spaceFeatures: {
          roomCount: { type: Number, required: false }, // عدد الغرف
          hallCount: { type: Number, required: false }, // عدد القاعات
          capacity: {
            overnightStay: { type: Number, default: 0 }, // بالمبيت
            underTheTents: { type: Number, default: 0 }, // تحت الخيام
            activationSpaces: { type: Number, default: 0 }, // فضاءات التنشيط
          }
        },
        
        // الخدمات التي توفرها المؤسسة
        servicesProvided: {type: String, required: true},
        comNameProject: { type: String, required: true }, // الاسم التجاري للمشروع
        // طبيعة المشروع
        natureProject1: {type: String, required: true},
    
        numberOfJobs1: { type: Number, default: 0 }, // عدد مواطن الشغل 
        director: {
          nameD: { type: String, required: true }, // اسم المدير
          lastNameD: { type: String, required: true }, // لقب المدير
          idCinD: { type: String, required: true, unique: true }, // رقم الهوية
          localCinD: { type: String, required: true }, // مكان إصدار الهوية
          dateCinD: { type: Date, required: true }, // تاريخ إصدار الهوية
          educLevelD: { type: String, required: true }, // المستوى التعليمي
          lastCertificateD: { type: String, required: false }, // الشهادة الأخيرة الحاصلة عليها
        },
      },
      //ب - تنضيم الرحلات خارج الجمهورية
      OrganizingTripsOutsideTheRepublic: {  
        InvestActivity1: {
          type: [String],
          enum: [
            'فضاء إقامة وتغذية', 
            'فضاء تخييم',
            'فضاء تنشيط',         
          ],
          required: true,
        },
        IntroInvestor1: { type: String, required: true }, // تقديم المستثمر
        NameProjectComm1: { type: String, required: true },// الاسم التجاري للمشروع
        AddressHeadquarters1: { type: String, required: true },//عنوان المقر الاجتماعي
        State1: { 
          type: String, 
          required: true,
          enum: stateEnum // Utilisation de l'enum pour les états de la Tunisie
        },
        Dependency1 : { type: String, required: true },
        Municipality1: { type: String, required: true },
        PostalCode1: { type: Number, required: true },
      },
      //تنظيم الانشطة الترفيهية للشباب و الطفولة
      recreationalActivities : {  
        InvestActivity2: {
          type: [String],
          enum: [
            'كشخص طبيعي', 
            'كهيكل جمعياتي',
            'كمؤسسة خاصة',        
          ],
          required: true,
        },
        natureProject2: {
          type: [String],
          enum: [
            'رحلات داخلية',
            'مصائف و مخيمات',
            'ملتقيات',         
          ],
          required: true,
        }, 
        NameProjectComm2: { type: String, required: true },// الاسم التجاري للمشروع
        AddressHeadquarters2: { type: String, required: true },//عنوان المقر الاجتماعي
        State2: { 
          type: String, 
          required: true,
          enum: stateEnum // Utilisation de l'enum pour les états de la Tunisie
        },
        Dependency2 : { type: String, required: true },
        Municipality2: { type: String, required: true },
        PostalCode2: { type: Number, required: true },
      
      },
      //الاستثمار و التمويل
      InvestmentFinancing : {  
        investment: {
          land: { type: Number}, // الأرض - المبلغ
          buildings: { type: Number}, // البناء - المبلغ
          Initialization:{ type: Number}, //التهيءة- المبلغ
          equipment: { type: Number }, // التجهيز - المبلغ
          equi :{ type: Number },//المعدات
          otherExpenses: { type: Number}, // مصاريف مختلفة - المبلغ
          total: { type: Number }, // المجموع للاستثمار
        },
        financing: {
          selfFunds: { type: Number}, // أموال ذاتية - المبلغ
          longTermLoans: { type: Number}, // قروض طويلة المدى - المبلغ
          mediumTermLoans: { type: Number}, // قروض متوسطة المدى - المبلغ
          shortTermLoans: { type: Number }, // قروض قصيرة المدى - المبلغ
          grants: { type: Number}, // منح - المبلغ
          otherResources: { type: Number }, // موارد أخرى - المبلغ
          total: { type: Number }, // المجموع للتمويل
        },
      
      },

      
      

    },
    { timestamps: true } // Ajout des champs createdAt et updatedAt
  );

  module.exports = mongoose.model('Investor', investorSchema);