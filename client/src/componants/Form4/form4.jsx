import React, { useEffect, useState } from "react";
import axios from "axios";
import "./form4.css";
import generatePDF from "./generatePDF4";

const SportForm = () => {
  const propertyUsageFormatsEnum = [
    "شهادة ملكية",
    "عقد بيع",
    "عقد وعد بالبيع",
    "عقد كراء",
    "عقد وعد بالكراء",
    "عقد هبة",
    "حالة اخرى اذكرها",
  ];

  const stateEnum = [
    "أريانة",
    "باجة",
    "بن عروس",
    "بنزرت",
    "قابس",
    "قفصة",
    "جندوبة",
    "القيروان",
    "القصرين",
    "قبلي",
    "الكاف",
    "مدنين",
    "المهدية",
    "منوبة",
    "المنستير",
    "نابل",
    "صفاقس",
    "سيدي بوزيد",
    "سليانة",
    "سوسة",
    "تطاوين",
    "توزر",
    "تونس",
    "زغوان",
  ];

  const initialFormData = {
    Motivation: {
      namePrenom: "",
      idCin: "شخص طبيعي تونسية",
      numeroIdentite: "",
      numeroPasseport: "",
      numeroRegistreCommerce: "",
      Telephone: "",
      email: "",
      PersonalAddress: "",
      InstituName: "",
    },
    PropertyID: {
      PropertyAddress: "",
      State2: "",
      Dependency2: "",
      propertyUsageFormats: [
        {
          format: "",
          otherDetails: "",
          pdfFile: null,
        },
      ],
      totalPropertyArea: 0,
      gymRoom: { exists: "لا", numberOfRooms: 0, area: 0 },
      swimmingPool: { exists: "لا", numberOfRooms: 0, area: 0 },
      changingRooms: { exists: "لا", numberOfRooms: 0, area: 0 },
      sanitaryUnits: { exists: "لا", numberOfRooms: 0, area: 0 },
      storageSpace: { exists: "لا", area: 0 },
      outdoorSpace: { exists: "لا", area: 0 },
      carShelter: { exists: "لا", area: 0 },
    },
  };
  const roomLabels = {
    gymRoom: "قاعة الرياضة",
    swimmingPool: "المسبح",
    changingRooms: "غرف تبديل الملابس",
    sanitaryUnits: "المرافق الصحية",
    storageSpace: "مساحة التخزين",
    outdoorSpace: "المساحة الخارجية",
    carShelter: "موقف السيارات",
  };
  
  const [formData, setFormData] = useState(initialFormData);
  useEffect(() => {
    console.log(formData);
  }, [formData]);
  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    const keys = name.split(".");

    setFormData((prevData) => {
      const newData = { ...prevData };
      let current = newData;

      keys.forEach((key, index) => {
        if (key.includes("[")) {
          // Handle arrays (e.g., propertyUsageFormats[0].format)
          const arrayKey = key.split("[")[0]; // propertyUsageFormats
          const arrayIndex = key.match(/\[(\d+)\]/)[1]; // 0
          const nestedKey = key.split("].")[1]; // format

          if (!current[arrayKey]) current[arrayKey] = [];
          if (!current[arrayKey][arrayIndex]) current[arrayKey][arrayIndex] = {};

          if (index === keys.length - 1) {
            current[arrayKey][arrayIndex][nestedKey] = value;
          } else {
            current = current[arrayKey][arrayIndex];
          }
        } else {
          // Handle regular nested objects
          if (index === keys.length - 1) {
            current[key] = value;
          } else {
            if (!current[key]) current[key] = {};
            current = current[key];
          }
        }
      });

      return newData;
    });
  };

  // Handle file input changes
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type !== "application/pdf") {
      alert("Veuillez sélectionner un fichier PDF.");
      return;
    }

    setFormData((prevData) => ({
      ...prevData,
      PropertyID: {
        ...prevData.PropertyID,
        propertyUsageFormats: [
          {
            ...prevData.PropertyID.propertyUsageFormats[0],
            pdfFile: file,
          },
        ],
      },
    }));
  };

  // Validate the form
  const validateForm = () => {
    const requiredFields = [
      "Motivation.namePrenom",
      "Motivation.idCin",
      "Motivation.Telephone",
      "Motivation.email",
      "Motivation.PersonalAddress",
      "Motivation.InstituName",
      "PropertyID.PropertyAddress",
      "PropertyID.State2",
      "PropertyID.Dependency2",
      "PropertyID.totalPropertyArea",
      "PropertyID.gymRoom.exists",
      "PropertyID.swimmingPool.exists",
      "PropertyID.changingRooms.exists",
      "PropertyID.sanitaryUnits.exists",
      "PropertyID.storageSpace.exists",
      "PropertyID.outdoorSpace.exists",
      "PropertyID.carShelter.exists",
    ];

    for (let field of requiredFields) {
      const keys = field.split(".");
      let value = formData;

      keys.forEach((key) => {
        value = value[key];
      });

      if (!value || value.toString().trim() === "") {
        alert(`Le champ ${field} est requis.`);
        return false;
      }
    }
    if (!formData.Motivation.idCin) {
      alert("نوع المستثمر مطلوب.");
      return false;
    }
    // Validate dynamic fields based on idCin
    if (
      formData.Motivation.idCin === "شخص طبيعي تونسية" &&
      !formData.Motivation.numeroIdentite
    ) {
      alert("رقم بطاقة التعريف الوطنية مطلوب.");
      return false;
    }

    if (
      formData.Motivation.idCin === "شخص طبيعي اجنبي" &&
      !formData.Motivation.numeroPasseport
    ) {
      alert("رقم جواز السفر مطلوب.");
      return false;
    }

    if (
      formData.Motivation.idCin === "شخص معنوي" &&
      !formData.Motivation.numeroRegistreCommerce
    ) {
      alert("رقم السجل التجاري مطلوب.");
      return false;
    }

    // Validate PDF file
    if (!formData.PropertyID.propertyUsageFormats[0].pdfFile) {
      alert("Veuillez sélectionner un fichier PDF.");
      return false;
    }

    return true;
  };


  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      console.log("Form validation failed");
      return;
    }
  
    try {

      const formDataToSend = new FormData();
      const pdfFile = formData.PropertyID.propertyUsageFormats[0].pdfFile;
      formDataToSend.append("pdfFile", pdfFile);
  
      const jsonData = {
        Motivation: {
          ...formData.Motivation,
          numeroIdentite:
            formData.Motivation.idCin === "شخص طبيعي تونسية"
              ? formData.Motivation.numeroIdentite
              : "",
          numeroPasseport:
            formData.Motivation.idCin === "شخص طبيعي اجنبي"
              ? formData.Motivation.numeroPasseport
              : "",
          numeroRegistreCommerce:
            formData.Motivation.idCin === "شخص معنوي"
              ? formData.Motivation.numeroRegistreCommerce
              : "",
        },
        PropertyID: {
          ...formData.PropertyID,
          propertyUsageFormats: [
            {
              format: formData.PropertyID.propertyUsageFormats[0].format,
              otherDetails: formData.PropertyID.propertyUsageFormats[0].otherDetails,
            },
          ],
        },
      };
  
      formDataToSend.append("data", JSON.stringify(jsonData));
      console.log("Data to send:", formDataToSend);
      const response = await axios.post(
        "http://localhost:9000/api/invsport/",
        formDataToSend,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      console.log("Server Response:", response.data);
  
      alert("تم حفظ البيانات بنجاح!");
      generatePDF(formData);
      setFormData(initialFormData);
    } catch (error) {
      console.error("Error submitting data:", error.response?.data || error.message);
      if (error.response?.data?.errorMessage) {
        alert(error.response.data.errorMessage); // Display backend error message
      } else {
        alert("حدث خطأ أثناء إرسال البيانات");
      }
    }
  };

  return (
    <div className="professional-form">
      <h2 className="inve">
        استمارة بيانات
        <i className="fas fa-chart-line"></i>
      </h2>
      <h3>معلومات المستثمر</h3>
      <form onSubmit={handleSubmit}>
        {/* Informations de base */}
        <div className="form-row">
          <div className="form-group">
            <label>الاسم واللقب:</label>
            <input
              type="text"
              name="Motivation.namePrenom"
              value={formData.Motivation.namePrenom}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>
          <div className="form-group">
            <label>رقم الهوية الشخصية:</label>
            <select
              name="Motivation.idCin"
              value={formData.Motivation.idCin}
              onChange={handleChange}
              className="form-input"
              required
            >
              <option value="">اختر نوع المستثمر</option>
              <option value="شخص طبيعي تونسية">شخص طبيعي تونسية</option>
              <option value="شخص طبيعي اجنبي">شخص طبيعي اجنبي</option>
              <option value="شخص معنوي">شخص معنوي</option>
            </select>
          </div>
        </div>

        {/* Champs dynamiques en fonction de idCin */}
        {formData.Motivation.idCin === "شخص طبيعي تونسية" && (
          <div className="form-row">
            <div className="form-group">
              <label>رقم بطاقة التعريف الوطنية:</label>
              <input
                type="text"
                name="Motivation.numeroIdentite"
                value={formData.Motivation.numeroIdentite}
                onChange={handleChange}
                className="form-input"
                required
              />
            </div>
          </div>
        )}

        {formData.Motivation.idCin === "شخص طبيعي اجنبي" && (
          <div className="form-row">
            <div className="form-group">
              <label>رقم جواز السفر:</label>
              <input
                type="text"
                name="Motivation.numeroPasseport"
                value={formData.Motivation.numeroPasseport}
                onChange={handleChange}
                className="form-input"
                required
              />
            </div>
          </div>
        )}

        {formData.Motivation.idCin === "شخص معنوي" && (
          <div className="form-row">
            <div className="form-group">
              <label>رقم السجل التجاري:</label>
              <input
                type="text"
                name="Motivation.numeroRegistreCommerce"
                value={formData.Motivation.numeroRegistreCommerce}
                onChange={handleChange}
                className="form-input"
                required
              />
            </div>
          </div>
        )}

        {/* Autres champs */}
        <div className="form-row">
          <div className="form-group">
            <label>رقم الهاتف:</label>
            <input
              type="number"
              name="Motivation.Telephone"
              value={formData.Motivation.Telephone}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>
          <div className="form-group">
            <label>البريد الإلكتروني:</label>
            <input
              type="email"
              name="Motivation.email"
              value={formData.Motivation.email}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>العنوان الشخصي:</label>
            <input
              type="text"
              name="Motivation.PersonalAddress"
              value={formData.Motivation.PersonalAddress}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>
          <div className="form-group">
            <label>اسم المؤسسة:</label>
            <input
              type="text"
              name="Motivation.InstituName"
              value={formData.Motivation.InstituName}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>
        </div>

        {/* هوية العقار */}
        <h3>هوية العقار</h3>
        <div className="form-row">
          <div className="form-group">
            <label>عنوان العقار:</label>
            <input
              type="text"
              name="PropertyID.PropertyAddress"
              value={formData.PropertyID.PropertyAddress}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>
          <div className="form-group">
            <label>الولاية:</label>
            <select
              name="PropertyID.State2"
              value={formData.PropertyID.State2}
              onChange={handleChange}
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
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>المعتمدية:</label>
            <input
              type="text"
              name="PropertyID.Dependency2"
              value={formData.PropertyID.Dependency2}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>
          <div className="form-group">
            <label>المساحة الجملية للعقار (م²):</label>
            <input
              type="number"
              name="PropertyID.totalPropertyArea"
              value={formData.PropertyID.totalPropertyArea}
              onChange={handleChange}
              className="form-input"
              required
              min="180"
              max="300"
            />
          </div>
        </div>

        {/* صيغ إستغلال العقار */}
        <h3>صيغ إستغلال العقار</h3>
        <div className="form-row">
          <div className="form-group">
            <label>صيغة الاستغلال:</label>
            <select
              name="PropertyID.propertyUsageFormats[0].format"
              value={formData.PropertyID.propertyUsageFormats[0].format}
              onChange={handleChange}
              className="form-input"
              required
            >
              <option value="">اختر صيغة الاستغلال</option>
              {propertyUsageFormatsEnum.map((format, idx) => (
                <option key={idx} value={format}>
                  {format}
                </option>
              ))}
            </select>
          </div>
          {formData.PropertyID.propertyUsageFormats[0].format === "حالة اخرى اذكرها" && (
            <div className="form-group">
              <label>تفاصيل أخرى:</label>
              <input
                type="text"
                name="PropertyID.propertyUsageFormats[0].otherDetails"
                value={formData.PropertyID.propertyUsageFormats[0].otherDetails}
                onChange={handleChange}
                className="form-input"
                required
              />
            </div>
          )}
          <div className="form-group">
            <label>تحميل ملف PDF:</label>
            <input
              type="file"
              name="PropertyID.propertyUsageFormats[0].pdfFile"
              onChange={handleFileChange}
              className="form-input"
              accept="application/pdf"
              required
            />
          </div>
        </div>

        {/* Détails des pièces */}
        {[
  "gymRoom",
  "swimmingPool",
  "changingRooms",
  "sanitaryUnits",
  "storageSpace",
  "outdoorSpace",
  "carShelter",
].map((roomType) => (
  <div key={roomType} className="form-row">
    <div className="form-group">
      <label>{roomLabels[roomType]} موجود:</label>
      <select
        name={`PropertyID.${roomType}.exists`}
        value={formData.PropertyID[roomType].exists}
        onChange={handleChange}
        className="form-input"
        required
      >
        <option value="لا">لا</option>
        <option value="نعم">نعم</option>
      </select>
    </div>
    {formData.PropertyID[roomType].exists === "نعم" && (
      <>
        {roomType !== "storageSpace" &&
          roomType !== "outdoorSpace" &&
          roomType !== "carShelter" && (
            <div className="form-group">
              <label>عدد الغرف:</label>
              <input
                type="number"
                name={`PropertyID.${roomType}.numberOfRooms`}
                value={formData.PropertyID[roomType].numberOfRooms}
                onChange={handleChange}
                className="form-input"
                required
              />
            </div>
          )}
        <div className="form-group">
          <label>المساحة (م²):</label>
          <input
            type="number"
            name={`PropertyID.${roomType}.area`}
            value={formData.PropertyID[roomType].area}
            onChange={handleChange}
            className="form-input"
            required
          />
        </div>
      </>
    )}
  </div>
))}

        {/* Bouton de soumission */}
        <div className="submit-button-container1">
          <button type="submit" className="submit-button">
            إرسال
          </button>
        </div>
      </form>
    </div>
  );
};

export default SportForm;