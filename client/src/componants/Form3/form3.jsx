import React, { useState } from "react";
import axios from "axios";
import './form3.css';
import generatePDF from './generatePDF2';
 

const Form3 = () => {
  // État pour stocker les données du formulaire
  const [formData, setFormData] = useState({
    name: "",
    lastName: "",
    birthDate: "",
    local: "",
    idCin: "",
    localCin: "",
    dateCin: "",
    personalAddress: "",
    educLevel: "",
    lastCertificate: "",
    activitySeniority: "",
    characOfProject: {
      components: "",
      component1: "",
      component2: "",
      component3: "",
      component4: "",
    },
    NatureProject: "",
    expectedJobOpportunities: {
      degreeHolders: "",
      others: "",
    },
    institutionDirector: {
      nameD: "",
      lastNameD: "",
      idCinD: "",
      localCinD: "",
      dateCinD: "",
      educLevelD: "",
      lastCertificate: "",
    },
    investmentAndFunding: [],
  });

  // Gestion des changements dans les champs du formulaire
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Gestion des changements dans les champs imbriqués
  const handleNestedChange = (parent, field, value) => {
    setFormData((prevData) => ({
      ...prevData,
      [parent]: {
        ...prevData[parent],
        [field]: value,
      },
    }));
  };

  // Gestion des changements dans le tableau investmentAndFunding
  const handleInvestmentChange = (index, field, value) => {
    const updatedInvestments = [...formData.investmentAndFunding];
    updatedInvestments[index][field] = value;
    setFormData((prevData) => ({
      ...prevData,
      investmentAndFunding: updatedInvestments,
    }));
  };

  // Ajouter un nouvel élément à investmentAndFunding
  const addInvestment = () => {
    setFormData((prevData) => ({
      ...prevData,
      investmentAndFunding: [
        ...prevData.investmentAndFunding,
        {
          type: "",
          amountE: "",
          sourceE: "",
          notesE: "",
          amountB: "",
          sourceB: "",
          notesB: "",
          amountC: "",
          sourceC: "",
          notesC: "",
          amountD: "",
          sourceD: "",
          notesD: "",
          amountF: "",
          sourceF: "",
          notesF: "",
          amountG: "",
          sourceG: "",
          notesG: "",
        },
      ],
    }));
  };

  // Soumission du formulaire
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:9000/api/InvLoisir/",
        formData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      console.log("Réponse du serveur :", response.data);
      alert("تم إرسال النموذج بنجاح!");
      generatePDF(formData);
    } catch (error) {
      console.error("Erreur lors de la soumission :", error);
      alert("حدث خطأ أثناء إرسال النموذج.");
    }
  };

  // Afficher les champs spécifiques en fonction du type d'investissement
  const renderInvestmentFields = (investment, index) => {
    switch (investment.type) {
      case "الأرض":
        return (
          <>
            <div className="form-group">
              <label>المبلغ للأرض:</label>
              <input
                type="number"
                value={investment.amountE}
                onChange={(e) =>
                  handleInvestmentChange(index, "amountE", e.target.value)
                }
                className="form-input"
                required
              />
            </div>
            <div className="form-group">
              <label>مصدر التمويل للأرض:</label>
              <input
                type="text"
                value={investment.sourceE}
                onChange={(e) =>
                  handleInvestmentChange(index, "sourceE", e.target.value)
                }
                className="form-input"
                required
              />
            </div>
            <div className="form-group">
              <label>ملاحظات للأرض:</label>
              <input
                type="text"
                value={investment.notesE}
                onChange={(e) =>
                  handleInvestmentChange(index, "notesE", e.target.value)
                }
                className="form-input"
                required
              />
            </div>
          </>
        );
      case "البناءات":
        return (
          <>
            <div className="form-group">
              <label>المبلغ للبناءات:</label>
              <input
                type="number"
                value={investment.amountB}
                onChange={(e) =>
                  handleInvestmentChange(index, "amountB", e.target.value)
                }
                className="form-input"
                required
              />
            </div>
            <div className="form-group">
              <label>مصدر التمويل للبناءات:</label>
              <input
                type="text"
                value={investment.sourceB}
                onChange={(e) =>
                  handleInvestmentChange(index, "sourceB", e.target.value)
                }
                className="form-input"
                required
              />
            </div>
            <div className="form-group">
              <label>ملاحظات للبناءات:</label>
              <input
                type="text"
                value={investment.notesB}
                onChange={(e) =>
                  handleInvestmentChange(index, "notesB", e.target.value)
                }
                className="form-input"
                required
              />
            </div>
          </>
        );
      case "التهيئة":
        return (
          <>
            <div className="form-group">
              <label>المبلغ للتهيئة:</label>
              <input
                type="number"
                value={investment.amountC}
                onChange={(e) =>
                  handleInvestmentChange(index, "amountC", e.target.value)
                }
                className="form-input"
                required
              />
            </div>
            <div className="form-group">
              <label>مصدر التمويل للتهيئة:</label>
              <input
                type="text"
                value={investment.sourceC}
                onChange={(e) =>
                  handleInvestmentChange(index, "sourceC", e.target.value)
                }
                className="form-input"
                required
              />
            </div>
            <div className="form-group">
              <label>ملاحظات للتهيئة:</label>
              <input
                type="text"
                value={investment.notesC}
                onChange={(e) =>
                  handleInvestmentChange(index, "notesC", e.target.value)
                }
                className="form-input"
                required
              />
            </div>
          </>
        );
      case "التجهيز":
        return (
          <>
            <div className="form-group">
              <label>المبلغ للتجهيز:</label>
              <input
                type="number"
                value={investment.amountD}
                onChange={(e) =>
                  handleInvestmentChange(index, "amountD", e.target.value)
                }
                className="form-input"
                required
              />
            </div>
            <div className="form-group">
              <label>مصدر التمويل للتجهيز:</label>
              <input
                type="text"
                value={investment.sourceD}
                onChange={(e) =>
                  handleInvestmentChange(index, "sourceD", e.target.value)
                }
                className="form-input"
                required
              />
            </div>
            <div className="form-group">
              <label>ملاحظات للتجهيز:</label>
              <input
                type="text"
                value={investment.notesD}
                onChange={(e) =>
                  handleInvestmentChange(index, "notesD", e.target.value)
                }
                className="form-input"
                required
              />
            </div>
          </>
        );
      case "المعدات":
        return (
          <>
            <div className="form-group">
              <label>المبلغ للمعدات:</label>
              <input
                type="number"
                value={investment.amountF}
                onChange={(e) =>
                  handleInvestmentChange(index, "amountF", e.target.value)
                }
                className="form-input"
                required
              />
            </div>
            <div className="form-group">
              <label>مصدر التمويل للمعدات:</label>
              <input
                type="text"
                value={investment.sourceF}
                onChange={(e) =>
                  handleInvestmentChange(index, "sourceF", e.target.value)
                }
                className="form-input"
                required
              />
            </div>
            <div className="form-group">
              <label>ملاحظات للمعدات:</label>
              <input
                type="text"
                value={investment.notesF}
                onChange={(e) =>
                  handleInvestmentChange(index, "notesF", e.target.value)
                }
                className="form-input"
                required
              />
            </div>
          </>
        );
      case "مصاريف مختلفة":
        return (
          <>
            <div className="form-group">
              <label>المبلغ للمصاريف المختلفة:</label>
              <input
                type="number"
                value={investment.amountG}
                onChange={(e) =>
                  handleInvestmentChange(index, "amountG", e.target.value)
                }
                className="form-input"
                required
              />
            </div>
            <div className="form-group">
              <label>مصدر التمويل للمصاريف المختلفة:</label>
              <input
                type="text"
                value={investment.sourceG}
                onChange={(e) =>
                  handleInvestmentChange(index, "sourceG", e.target.value)
                }
                className="form-input"
                required
              />
            </div>
            <div className="form-group">
              <label>ملاحظات للمصاريف المختلفة:</label>
              <input
                type="text"
                value={investment.notesG}
                onChange={(e) =>
                  handleInvestmentChange(index, "notesG", e.target.value)
                }
                className="form-input"
                required
              />
            </div>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="professional-form">
        
      <h2 className="inve">نموذج استثمار في مجالات الشباب والرياضة
      <i class="fas fa-chart-line"></i>
      </h2>
      
      <form onSubmit={handleSubmit}>
        {/* Informations de base */}
        <h3>معلومات المستثمر</h3>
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
            <label>رقم البطاقة الوطنية:</label>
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
            <label>مكان إصدار البطاقة الوطنية:</label>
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
            <label>تاريخ إصدار البطاقة الوطنية:</label>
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
            <label>آخر شهادة حصلت عليها:</label>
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
            <label>الأقدمية في النشاط (بالسنوات):</label>
            <input
              type="number"
              name="activitySeniority"
              value={formData.activitySeniority}
              onChange={handleChange}
              className="form-input"
            />
          </div>
        </div>

        {/* Caractéristiques du projet */}
        <h3>   خاصيات المشروع الترفيهي</h3>
        <div className="form-row">
          <div className="form-group">
            <label>مكونات المشروع:</label>
            <select
              name="components"
              value={formData.characOfProject.components}
              onChange={(e) =>
                handleNestedChange("characOfProject", "components", e.target.value)
              }
              className="form-input"
              required
            >
              <option value="">اختر مكونًا</option>
              <option value="فضاءات الترفيه و الهواء الطلق و العروض">
                فضاءات الترفيه و الهواء الطلق و العروض
              </option>
              <option value="فضاءات الترفيهيه الرياضية">
                فضاءات الترفيهيه الرياضية
              </option>
              <option value="فضاء الانشطة الخدماتية">
                فضاء الانشطة الخدماتية
              </option>
              <option value="فضاءات الانشطة الثقافية و الفنية و العلمية">
                فضاءات الانشطة الثقافية و الفنية و العلمية
              </option>
            </select>
          </div>
        </div>

        {/* Nature du projet */}
        <h3>طبيعة المشروع</h3>
        <div className="form-row">
          
          <div className="form-group">
            <label>طبيعة المشروع:</label>
            <select
              name="NatureProject"
              value={formData.NatureProject}
              onChange={handleChange}
              className="form-input"
              required
            >
              <option value="">اختر طبيعة المشروع</option>
              <option value="إحداث">إحداث</option>
              <option value="تسوية وضعية قديمة">تسوية وضعية قديمة</option>
              <option value="توسيع">توسيع</option>
            </select>
          </div>
        </div>

        {/* Opportunités d'emploi */}
        <h3>عدد مواطن الشغل</h3>
        <div className="form-row">
          <div className="form-group">
            <label>عدد فرص العمل لحاملي الشهادات:</label>
            <input
              type="number"
              name="degreeHolders"
              value={formData.expectedJobOpportunities.degreeHolders}
              onChange={(e) =>
                handleNestedChange(
                  "expectedJobOpportunities",
                  "degreeHolders",
                  e.target.value
                )
              }
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label>عدد فرص العمل للآخرين:</label>
            <input
              type="number"
              name="others"
              value={formData.expectedJobOpportunities.others}
              onChange={(e) =>
                handleNestedChange(
                  "expectedJobOpportunities",
                  "others",
                  e.target.value
                )
              }
              className="form-input"
            />
          </div>
        </div>
        <h3>مدير الموسسة</h3>
        {/* Directeur de l'institution */}
        <div className="form-row">
          <div className="form-group">
            <label>اسم المدير:</label>
            <input
              type="text"
              name="nameD"
              value={formData.institutionDirector.nameD}
              onChange={(e) =>
                handleNestedChange("institutionDirector", "nameD", e.target.value)
              }
              className="form-input"
              required
            />
          </div>
          <div className="form-group">
            <label>لقب المدير:</label>
            <input
              type="text"
              name="lastNameD"
              value={formData.institutionDirector.lastNameD}
              onChange={(e) =>
                handleNestedChange("institutionDirector", "lastNameD", e.target.value)
              }
              className="form-input"
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>رقم البطاقة الوطنية للمدير:</label>
            <input
              type="text"
              name="idCinD"
              value={formData.institutionDirector.idCinD}
              onChange={(e) =>
                handleNestedChange("institutionDirector", "idCinD", e.target.value)
              }
              className="form-input"
              required
            />
          </div>
          <div className="form-group">
            <label>مكان إصدار البطاقة الوطنية للمدير:</label>
            <input
              type="text"
              name="localCinD"
              value={formData.institutionDirector.localCinD}
              onChange={(e) =>
                handleNestedChange("institutionDirector", "localCinD", e.target.value)
              }
              className="form-input"
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>تاريخ إصدار البطاقة الوطنية للمدير:</label>
            <input
              type="date"
              name="dateCinD"
              value={formData.institutionDirector.dateCinD}
              onChange={(e) =>
                handleNestedChange("institutionDirector", "dateCinD", e.target.value)
              }
              className="form-input"
              required
            />
          </div>
          <div className="form-group">
            <label>المستوى التعليمي للمدير:</label>
            <input
              type="text"
              name="educLevelD"
              value={formData.institutionDirector.educLevelD}
              onChange={(e) =>
                handleNestedChange("institutionDirector", "educLevelD", e.target.value)
              }
              className="form-input"
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>آخر شهادة حصل عليها المدير:</label>
            <input
              type="text"
              name="lastCertificate"
              value={formData.institutionDirector.lastCertificate}
              onChange={(e) =>
                handleNestedChange(
                  "institutionDirector",
                  "lastCertificate",
                  e.target.value
                )
              }
              className="form-input"
            />
          </div>
        </div>

        {/* Investissement et financement */}
        
        <div>
          <h4>الاستثمار والتمويل</h4>
          {formData.investmentAndFunding.map((investment, index) => (
            <div key={index} className="form-row">
              <div className="form-group">
                <label>نوع الاستثمار:</label>
                <select
                  value={investment.type}
                  onChange={(e) =>
                    handleInvestmentChange(index, "type", e.target.value)
                  }
                  className="form-input"
                  required
                >
                  <option value="">اختر نوعًا</option>
                  <option value="الأرض">الأرض</option>
                  <option value="البناءات">البناءات</option>
                  <option value="التهيئة">التهيئة</option>
                  <option value="التجهيز">التجهيز</option>
                  <option value="المعدات">المعدات</option>
                  <option value="مصاريف مختلفة">مصاريف مختلفة</option>
                </select>
              </div>

              {/* Afficher les champs spécifiques en fonction du type d'investissement */}
              {renderInvestmentFields(investment, index)}
            </div>
          ))}
          <button type="button" onClick={addInvestment} className="submit-button1">
            إضافة استثمار
          </button>
        </div>

        {/* Bouton de soumission */}
        <div className="submit-button-container1">
          <button type="submit" className="submit-button">
            إرسال النموذج
          </button>
        </div>
        <div>.</div>
      </form>
    </div>
  );
};

export default Form3; 