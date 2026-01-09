import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './form1.css'; // Ensure you import the CSS file
import generatePDF from './generatePDF';

const stateEnum = [
  "أريانة", "باجة", "بن عروس", "بنزرت", "قابس", "قفصة", "جندوبة",
  "القيروان", "القصرين", "قبلي", "الكاف", "مدنين", "المهدية",
  "منوبة", "المنستير", "نابل", "صفاقس", "سيدي بوزيد", "سليانة",
  "سوسة", "تطاوين", "توزر", "تونس", "زغوان"
];

const investActivity1Enum = [
  'فضاء إقامة وتغذية',
  'فضاء تخييم',
  'فضاء تنشيط'
];

const investActivity2Enum = [
  'كشخص طبيعي',
  'كهيكل جمعياتي',
  'كمؤسسة خاصة'
];

const natureProject2Enum = [
  'رحلات داخلية',
  'مصائف و مخيمات',
  'ملتقيات'
];

const Form1 = () => {
  const [formData, setFormData] = useState({
    name: '',
    lastName: '',
    birthDate: '',
    local: '',
    idCin: '',
    localCin: '',
    dateCin: '',
    personalAddress: '',
    educLevel: '',
    lastCertificate: '',
    activitySeniority: 0,
    PrivateInstitution: {
      institutionType: '',
      spaceFeatures: {
        roomCount: 0,
        hallCount: 0,
        capacity: {
          overnightStay: 0,
          underTheTents: 0,
          activationSpaces: 0
        }
      },
      servicesProvided: '',
      comNameProject: '',
      natureProject1: '',
      numberOfJobs1: 0,
      director: {
        nameD: '',
        lastNameD: '',
        idCinD: '',
        localCinD: '',
        dateCinD: '',
        educLevelD: '',
        lastCertificateD: ''
      }
    },
    OrganizingTripsOutsideTheRepublic: {
      InvestActivity1: [],
      IntroInvestor1: '',
      NameProjectComm1: '',
      AddressHeadquarters1: '',
      State1: '',
      Dependency1: '',
      Municipality1: '',
      PostalCode1: 0
    },
    recreationalActivities: {
      InvestActivity2: [],
      natureProject2: [],
      NameProjectComm2: '',
      AddressHeadquarters2: '',
      State2: '',
      Dependency2: '',
      Municipality2: '',
      PostalCode2: 0
    },
    InvestmentFinancing: {
      investment: {
        land: 0,
        buildings: 0,
        Initialization: 0,
        equipment: 0,
        equi: 0,
        otherExpenses: 0,
        total: 0,
      },
      financing: {
        selfFunds: 0,
        longTermLoans: 0,
        mediumTermLoans: 0,
        shortTermLoans: 0,
        grants: 0,
        otherResources: 0,
        total: 0,
      },
    }
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleNestedChange = (path, value) => {
    const keys = path.split('.');
    setFormData((prevData) => {
      const newData = { ...prevData };
      let current = newData;

      for (let i = 0; i < keys.length - 1; i++) {
        if (!current[keys[i]]) {
          current[keys[i]] = {};
        }
        current = current[keys[i]];
      }

      current[keys[keys.length - 1]] = value;
      return newData;
    });
  };

  const handleArrayChange = (path, value, isChecked) => {
    const keys = path.split('.');
    setFormData((prevData) => {
      const newData = { ...prevData };
      let current = newData;

      for (let i = 0; i < keys.length - 1; i++) {
        if (!current[keys[i]]) {
          current[keys[i]] = {};
        }
        current = current[keys[i]];
      }

      if (isChecked) {
        current[keys[keys.length - 1]] = [...current[keys[keys.length - 1]], value];
      } else {
        current[keys[keys.length - 1]] = current[keys[keys.length - 1]].filter(item => item !== value);
      }

      return newData;
    });
  };

  useEffect(() => {
    const investmentTotal =
      Number(formData.InvestmentFinancing.investment.land) +
      Number(formData.InvestmentFinancing.investment.buildings) +
      Number(formData.InvestmentFinancing.investment.Initialization) +
      Number(formData.InvestmentFinancing.investment.equipment) +
      Number(formData.InvestmentFinancing.investment.equi) +
      Number(formData.InvestmentFinancing.investment.otherExpenses);

    setFormData((prevData) => ({
      ...prevData,
      InvestmentFinancing: {
        ...prevData.InvestmentFinancing,
        investment: {
          ...prevData.InvestmentFinancing.investment,
          total: investmentTotal,
        },
      }
    }));
  }, [
    formData.InvestmentFinancing.investment.land,
    formData.InvestmentFinancing.investment.buildings,
    formData.InvestmentFinancing.investment.Initialization,
    formData.InvestmentFinancing.investment.equipment,
    formData.InvestmentFinancing.investment.equi,
    formData.InvestmentFinancing.investment.otherExpenses,
  ]);

  useEffect(() => {
    const financingTotal =
      Number(formData.InvestmentFinancing.financing.selfFunds) +
      Number(formData.InvestmentFinancing.financing.longTermLoans) +
      Number(formData.InvestmentFinancing.financing.mediumTermLoans) +
      Number(formData.InvestmentFinancing.financing.shortTermLoans) +
      Number(formData.InvestmentFinancing.financing.grants) +
      Number(formData.InvestmentFinancing.financing.otherResources);

    setFormData((prevData) => ({
      ...prevData,
      InvestmentFinancing: {
        ...prevData.InvestmentFinancing,
        financing: {
          ...prevData.InvestmentFinancing.financing,
          total: financingTotal,
        },
      }
    }));
  }, [
    formData.InvestmentFinancing.financing.selfFunds,
    formData.InvestmentFinancing.financing.longTermLoans,
    formData.InvestmentFinancing.financing.mediumTermLoans,
    formData.InvestmentFinancing.financing.shortTermLoans,
    formData.InvestmentFinancing.financing.grants,
    formData.InvestmentFinancing.financing.otherResources,
  ]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post('http://localhost:9000/api/investors/', formData, {
        headers: {
          'Content-Type': 'application/json'
        }
      });
      console.log('Response:', response.data);
      alert('تمت إضافة البيانات بنجاح!');
      generatePDF(formData);
    } catch (error) {
      console.error('Error:', error.response ? error.response.data : error.message);
      alert('فشل في إضافة البيانات.');
    }
  };

  
  return (
    <div className="professional-form">
    <h2 className="inve">
    <i class="fas fa-chart-line"></i>  
    استمارة بيانات تتعلق بالاستثمار في قطاع الشباب
    </h2>
      <h3>معلومات المستثمر</h3>
      <form onSubmit={handleSubmit}>
        {/* Informations de base */}
        <div className="form-row">
          <div className="form-group">
            <label>الاسم:</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>
          <div className="form-group">
            <label>اللقب:</label>
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>تاريخ الولادة:</label>
            <input
              type="date"
              name="birthDate"
              value={formData.birthDate}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>
          <div className="form-group">
            <label>مكان الولادة:</label>
            <input
              type="text"
              name="local"
              value={formData.local}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>رقم الهوية:</label>
            <input
              type="text"
              name="idCin"
              value={formData.idCin}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>
          <div className="form-group">
            <label>مكان إصدار الهوية:</label>
            <input
              type="text"
              name="localCin"
              value={formData.localCin}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>تاريخ إصدار الهوية:</label>
            <input
              type="date"
              name="dateCin"
              value={formData.dateCin}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>
          <div className="form-group">
            <label>العنوان الشخصي:</label>
            <input
              type="text"
              name="personalAddress"
              value={formData.personalAddress}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>المستوى التعليمي:</label>
            <input
              type="text"
              name="educLevel"
              value={formData.educLevel}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>
          <div className="form-group">
            <label>الشهادة الأخيرة الحاصلة عليها:</label>
            <input
              type="text"
              name="lastCertificate"
              value={formData.lastCertificate}
              onChange={handleChange}
              className="form-input"
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>الأقدمية في تعاطي النشاط (بالسنوات):</label>
            <input
              type="number"
              name="activitySeniority"
              value={formData.activitySeniority}
              onChange={handleChange}
              className="form-input"
            />
          </div>
        </div>

        {/* Informations sur l'institution privée */}
        <h3>     خاصيات النشاط </h3>
        <h4>الموسسة الشبابية الخاصة</h4>
        <div className="form-row">
          <div className="form-group">
            <label>نوع المؤسسة: </label>
            <select
              name="PrivateInstitution.institutionType"
              value={formData.PrivateInstitution.institutionType}
              onChange={(e) => handleNestedChange('PrivateInstitution.institutionType', e.target.value)}
              className="form-input"
              required
            >
              <option value="">اختر نوع المؤسسة</option>
              <option value="فضاء إقامة وتغذية">فضاء إقامة وتغذية</option>
              <option value="فضاء تخييم">فضاء تخييم</option>
              <option value="فضاء تنشيط">فضاء تنشيط</option>
            </select>
          </div>
          <div className="form-group">
            <label>عدد الغرف:</label>
            <input
              type="number"
              name="PrivateInstitution.spaceFeatures.roomCount"
              value={formData.PrivateInstitution.spaceFeatures.roomCount}
              onChange={(e) => handleNestedChange('PrivateInstitution.spaceFeatures.roomCount', e.target.value)}
              className="form-input"
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>عدد القاعات:</label>
            <input
              type="number"
              name="PrivateInstitution.spaceFeatures.hallCount"
              value={formData.PrivateInstitution.spaceFeatures.hallCount}
              onChange={(e) => handleNestedChange('PrivateInstitution.spaceFeatures.hallCount', e.target.value)}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label>السعة بالمبيت:</label>
            <input
              type="number"
              name="PrivateInstitution.spaceFeatures.capacity.overnightStay"
              value={formData.PrivateInstitution.spaceFeatures.capacity.overnightStay}
              onChange={(e) => handleNestedChange('PrivateInstitution.spaceFeatures.capacity.overnightStay', e.target.value)}
              className="form-input"
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>السعة تحت الخيام:</label>
            <input
              type="number"
              name="PrivateInstitution.spaceFeatures.capacity.underTheTents"
              value={formData.PrivateInstitution.spaceFeatures.capacity.underTheTents}
              onChange={(e) => handleNestedChange('PrivateInstitution.spaceFeatures.capacity.underTheTents', e.target.value)}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label>السعة في فضاءات التنشيط:</label>
            <input
              type="number"
              name="PrivateInstitution.spaceFeatures.capacity.activationSpaces"
              value={formData.PrivateInstitution.spaceFeatures.capacity.activationSpaces}
              onChange={(e) => handleNestedChange('PrivateInstitution.spaceFeatures.capacity.activationSpaces', e.target.value)}
              className="form-input"
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>الخدمات المقدمة:</label>
            <h6>(الاقامة و التغذية | | ايواء التربصات والانشطة التكوينية || التنشيط التربوي و الاجتماعي و الثقافي  ||غير ذالك     )</h6>
            <input
              type="text"
              name="PrivateInstitution.servicesProvided"
              value={formData.PrivateInstitution.servicesProvided}
              onChange={(e) => handleNestedChange('PrivateInstitution.servicesProvided', e.target.value)}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label>الاسم التجاري للمشروع:</label>
            <input
              type="text"
              name="PrivateInstitution.comNameProject"
              value={formData.PrivateInstitution.comNameProject}
              onChange={(e) => handleNestedChange('PrivateInstitution.comNameProject', e.target.value)}
              className="form-input"
              required
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>طبيعة المشروع:</label>
            
            <h6>(احداث  || تسوية و ضعية قديمة ||توسيع)</h6>
            <input
              type="text"
              name="PrivateInstitution.natureProject1"
              value={formData.PrivateInstitution.natureProject1}
              onChange={(e) => handleNestedChange('PrivateInstitution.natureProject1', e.target.value)}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label>عدد مواطن الشغل:</label>
            <input
              type="number"
              name="PrivateInstitution.numberOfJobs1"
              value={formData.PrivateInstitution.numberOfJobs1}
              onChange={(e) => handleNestedChange('PrivateInstitution.numberOfJobs1', e.target.value)}
              className="form-input"
            />
          </div>
        </div>

       
        <div className="form-row">
          <div className="form-group">
            <label>اسم المدير:</label>
            <input
              type="text"
              name="PrivateInstitution.director.nameD"
              value={formData.PrivateInstitution.director.nameD}
              onChange={(e) => handleNestedChange('PrivateInstitution.director.nameD', e.target.value)}
              className="form-input"
              required
            />
          </div>
          <div className="form-group">
            <label>لقب المدير:</label>
            <input
              type="text"
              name="PrivateInstitution.director.lastNameD"
              value={formData.PrivateInstitution.director.lastNameD}
              onChange={(e) => handleNestedChange('PrivateInstitution.director.lastNameD', e.target.value)}
              className="form-input"
              required
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>رقم هوية المدير:</label>
            <input
              type="text"
              name="PrivateInstitution.director.idCinD"
              value={formData.PrivateInstitution.director.idCinD}
              onChange={(e) => handleNestedChange('PrivateInstitution.director.idCinD', e.target.value)}
              className="form-input"
              required
            />
          </div>
          <div className="form-group">
            <label>مكان إصدار هوية المدير:</label>
            <input
              type="text"
              name="PrivateInstitution.director.localCinD"
              value={formData.PrivateInstitution.director.localCinD}
              onChange={(e) => handleNestedChange('PrivateInstitution.director.localCinD', e.target.value)}
              className="form-input"
              required
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>تاريخ إصدار هوية المدير:</label>
            <input
              type="date"
              name="PrivateInstitution.director.dateCinD"
              value={formData.PrivateInstitution.director.dateCinD}
              onChange={(e) => handleNestedChange('PrivateInstitution.director.dateCinD', e.target.value)}
              className="form-input"
              required
            />
          </div>
          <div className="form-group">
            <label>المستوى التعليمي للمدير:</label>
            <input
              type="text"
              name="PrivateInstitution.director.educLevelD"
              value={formData.PrivateInstitution.director.educLevelD}
              onChange={(e) => handleNestedChange('PrivateInstitution.director.educLevelD', e.target.value)}
              className="form-input"
              required
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>الشهادة الأخيرة الحاصلة عليها:</label>
            <input
              type="text"
              name="PrivateInstitution.director.lastCertificateD"
              value={formData.PrivateInstitution.director.lastCertificateD}
              onChange={(e) => handleNestedChange('PrivateInstitution.director.lastCertificateD', e.target.value)}
              className="form-input"
            />
          </div>
        </div>

        {/* تنظيم الرحلات خارج الجمهورية */}
        <h4>تنظيم الرحلات خارج الجمهورية</h4>
         
        <div className="form-row">
          <div className="form-group">
            <label>نشاط الاستثمار:</label>
            <select
              name="OrganizingTripsOutsideTheRepublic.InvestActivity1"
              value={formData.OrganizingTripsOutsideTheRepublic.InvestActivity1}
              onChange={(e) => handleNestedChange('OrganizingTripsOutsideTheRepublic.InvestActivity1', e.target.value)}
              className="form-input"
              required
            >
              <option value="">اختر نشاط الاستثمار</option>
              {investActivity1Enum.map((activity, index) => (
                <option key={index} value={activity}>
                  {activity}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>التعريف المستثمر:</label>
            <input
              type="text"
              name="OrganizingTripsOutsideTheRepublic.IntroInvestor1"
              value={formData.OrganizingTripsOutsideTheRepublic.IntroInvestor1}
              onChange={(e) => handleNestedChange('OrganizingTripsOutsideTheRepublic.IntroInvestor1', e.target.value)}
              className="form-input"
              required
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>الاسم التجاري للمشروع:</label>
            <input
              type="text"
              name="OrganizingTripsOutsideTheRepublic.NameProjectComm1"
              value={formData.OrganizingTripsOutsideTheRepublic.NameProjectComm1}
              onChange={(e) => handleNestedChange('OrganizingTripsOutsideTheRepublic.NameProjectComm1', e.target.value)}
              className="form-input"
              required
            />
          </div>
          <div className="form-group">
            <label>عنوان المقر الاجتماعي:</label>
            <input
              type="text"
              name="OrganizingTripsOutsideTheRepublic.AddressHeadquarters1"
              value={formData.OrganizingTripsOutsideTheRepublic.AddressHeadquarters1}
              onChange={(e) => handleNestedChange('OrganizingTripsOutsideTheRepublic.AddressHeadquarters1', e.target.value)}
              className="form-input"
              required
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>الولاية:</label>
            <select
              name="OrganizingTripsOutsideTheRepublic.State1"
              value={formData.OrganizingTripsOutsideTheRepublic.State1}
              onChange={(e) => handleNestedChange('OrganizingTripsOutsideTheRepublic.State1', e.target.value)}
              className="form-input"
              required
            >
              <option value="">اختر الولاية</option>
              {stateEnum.map((state, index) => (
                <option key={index} value={state}>
                  {state}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>المعتمدية:</label>
            <input
              type="text"
              name="OrganizingTripsOutsideTheRepublic.Dependency1"
              value={formData.OrganizingTripsOutsideTheRepublic.Dependency1}
              onChange={(e) => handleNestedChange('OrganizingTripsOutsideTheRepublic.Dependency1', e.target.value)}
              className="form-input"
              required
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>البلدية:</label>
            <input
              type="text"
              name="OrganizingTripsOutsideTheRepublic.Municipality1"
              value={formData.OrganizingTripsOutsideTheRepublic.Municipality1}
              onChange={(e) => handleNestedChange('OrganizingTripsOutsideTheRepublic.Municipality1', e.target.value)}
              className="form-input"
              required
            />
          </div>
          <div className="form-group">
            <label>الرمز البريدي:</label>
            <input
              type="number"
              name="OrganizingTripsOutsideTheRepublic.PostalCode1"
              value={formData.OrganizingTripsOutsideTheRepublic.PostalCode1}
              onChange={(e) => handleNestedChange('OrganizingTripsOutsideTheRepublic.PostalCode1', e.target.value)}
              className="form-input"
              required
            />
          </div>
        </div>

        {/* تنظيم الأنشطة الترفيهية */}
        <h4>تنظيم الأنشطة الترفيهية</h4>
        <div className="form-row">
          <div className="form-group">
            <label>   الاستثمار في هذا النشاط:</label>
            <select
              name="recreationalActivities.InvestActivity2"
              value={formData.recreationalActivities.InvestActivity2}
              onChange={(e) => handleNestedChange('recreationalActivities.InvestActivity2', e.target.value)}
              className="form-input"
              required
            >
              <option value="">اختر نشاط الاستثمار</option>
              {investActivity2Enum.map((activity, index) => (
                <option key={index} value={activity}>
                  {activity}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>طبيعة الانشطة:</label>
            <select
              name="recreationalActivities.natureProject2"
              value={formData.recreationalActivities.natureProject2}
              onChange={(e) => handleNestedChange('recreationalActivities.natureProject2', e.target.value)}
              className="form-input"
              required
            >
              <option value="">اختر طبيعة المشروع</option>
              {natureProject2Enum.map((nature, index) => (
                <option key={index} value={nature}>
                  {nature}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>الاسم التجاري للمشروع:</label>
            <input
              type="text"
              name="recreationalActivities.NameProjectComm2"
              value={formData.recreationalActivities.NameProjectComm2}
              onChange={(e) => handleNestedChange('recreationalActivities.NameProjectComm2', e.target.value)}
              className="form-input"
              required
            />
          </div>
          <div className="form-group">
            <label>عنوان المقر الاجتماعي:</label>
            <input
              type="text"
              name="recreationalActivities.AddressHeadquarters2"
              value={formData.recreationalActivities.AddressHeadquarters2}
              onChange={(e) => handleNestedChange('recreationalActivities.AddressHeadquarters2', e.target.value)}
              className="form-input"
              required
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>الولاية:</label>
            <select
              name="recreationalActivities.State2"
              value={formData.recreationalActivities.State2}
              onChange={(e) => handleNestedChange('recreationalActivities.State2', e.target.value)}
              className="form-input"
              required
            >
              <option value="">اختر الولاية</option>
              {stateEnum.map((state, index) => (
                <option key={index} value={state}>
                  {state}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>المعتمدية:</label>
            <input
              type="text"
              name="recreationalActivities.Dependency2"
              value={formData.recreationalActivities.Dependency2}
              onChange={(e) => handleNestedChange('recreationalActivities.Dependency2', e.target.value)}
              className="form-input"
              required
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>البلدية:</label>
            <input
              type="text"
              name="recreationalActivities.Municipality2"
              value={formData.recreationalActivities.Municipality2}
              onChange={(e) => handleNestedChange('recreationalActivities.Municipality2', e.target.value)}
              className="form-input"
              required
            />
          </div>
          <div className="form-group">
            <label>الرمز البريدي:</label>
            <input
              type="number"
              name="recreationalActivities.PostalCode2"
              value={formData.recreationalActivities.PostalCode2}
              onChange={(e) => handleNestedChange('recreationalActivities.PostalCode2', e.target.value)}
              className="form-input"
              required
            />
          </div>
        </div>

        {/* الاستثمار والتمويل */}
        <h3>الاستثمار والتمويل</h3>
        <h4>الاستثمار</h4>
        <div className="form-row">
          <div className="form-group">
            <label>الأرض:</label>
            <input
              type="number"
              name="InvestmentFinancing.investment.land"
              value={formData.InvestmentFinancing.investment.land}
              onChange={(e) => handleNestedChange('InvestmentFinancing.investment.land', e.target.value)}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label>البناء:</label>
            <input
              type="number"
              name="InvestmentFinancing.investment.buildings"
              value={formData.InvestmentFinancing.investment.buildings}
              onChange={(e) => handleNestedChange('InvestmentFinancing.investment.buildings', e.target.value)}
              className="form-input"
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>التهيئة:</label>
            <input
              type="number"
              name="InvestmentFinancing.investment.Initialization"
              value={formData.InvestmentFinancing.investment.Initialization}
              onChange={(e) => handleNestedChange('InvestmentFinancing.investment.Initialization', e.target.value)}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label>التجهيز:</label>
            <input
              type="number"
              name="InvestmentFinancing.investment.equipment"
              value={formData.InvestmentFinancing.investment.equipment}
              onChange={(e) => handleNestedChange('InvestmentFinancing.investment.equipment', e.target.value)}
              className="form-input"
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>المعدات:</label>
            <input
              type="number"
              name="InvestmentFinancing.investment.equi"
              value={formData.InvestmentFinancing.investment.equi}
              onChange={(e) => handleNestedChange('InvestmentFinancing.investment.equi', e.target.value)}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label>مصاريف أخرى:</label>
            <input
              type="number"
              name="InvestmentFinancing.investment.otherExpenses"
              value={formData.InvestmentFinancing.investment.otherExpenses}
              onChange={(e) => handleNestedChange('InvestmentFinancing.investment.otherExpenses', e.target.value)}
              className="form-input"
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>المجموع (الاستثمار):</label>
            <input
              type="number"
              name="InvestmentFinancing.investment.total"
              value={formData.InvestmentFinancing.investment.total}
              readOnly
              className="form-input"
            />
          </div>
        </div>

        <h4>التمويل</h4>
        <div className="form-row">
          <div className="form-group">
            <label>الأموال الذاتية:</label>
            <input
              type="number"
              name="InvestmentFinancing.financing.selfFunds"
              value={formData.InvestmentFinancing.financing.selfFunds}
              onChange={(e) => handleNestedChange('InvestmentFinancing.financing.selfFunds', e.target.value)}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label>القروض طويلة الأجل:</label>
            <input
              type="number"
              name="InvestmentFinancing.financing.longTermLoans"
              value={formData.InvestmentFinancing.financing.longTermLoans}
              onChange={(e) => handleNestedChange('InvestmentFinancing.financing.longTermLoans', e.target.value)}
              className="form-input"
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>القروض متوسطة الأجل:</label>
            <input
              type="number"
              name="InvestmentFinancing.financing.mediumTermLoans"
              value={formData.InvestmentFinancing.financing.mediumTermLoans}
              onChange={(e) => handleNestedChange('InvestmentFinancing.financing.mediumTermLoans', e.target.value)}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label>القروض قصيرة الأجل:</label>
            <input
              type="number"
              name="InvestmentFinancing.financing.shortTermLoans"
              value={formData.InvestmentFinancing.financing.shortTermLoans}
              onChange={(e) => handleNestedChange('InvestmentFinancing.financing.shortTermLoans', e.target.value)}
              className="form-input"
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>المنح:</label>
            <input
              type="number"
              name="InvestmentFinancing.financing.grants"
              value={formData.InvestmentFinancing.financing.grants}
              onChange={(e) => handleNestedChange('InvestmentFinancing.financing.grants', e.target.value)}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label>موارد أخرى:</label>
            <input
              type="number"
              name="InvestmentFinancing.financing.otherResources"
              value={formData.InvestmentFinancing.financing.otherResources}
              onChange={(e) => handleNestedChange('InvestmentFinancing.financing.otherResources', e.target.value)}
              className="form-input"
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>المجموع (التمويل):</label>
            <input
              type="number"
              name="InvestmentFinancing.financing.total"
              value={formData.InvestmentFinancing.financing.total}
              readOnly
              className="form-input"
            />
          </div>
        </div>

        {/* Bouton de soumission */}
        <button type="submit" className="submit-button">إرسال</button>
        <div>-</div>
      </form>
       
    </div>
  );
};

export default Form1;