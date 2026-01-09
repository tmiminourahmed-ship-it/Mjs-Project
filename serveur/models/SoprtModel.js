const mongoose = require('mongoose');

const stateEnum = [
  "أريانة", "باجة", "بن عروس", "بنزرت", "قابس", "قفصة", "جندوبة", 
  "القيروان", "القصرين", "قبلي", "الكاف", "مدنين", "المهدية", 
  "منوبة", "المنستير", "نابل", "صفاقس", "سيدي بوزيد", "سليانة", 
  "سوسة", "تطاوين", "توزر", "تونس", "زغوان"
];

const propertyUsageFormatsEnum = [
  "شهادة ملكية",
  "عقد بيع",
  "عقد وعد بالبيع",
  "عقد كراء",
  "عقد وعد بالكراء",
  "عقد هبة",
  "حالة اخرى اذكرها"
];

const SportSchema = new mongoose.Schema(
  {
    Motivation: {
      namePrenom: { type: String, required: true },
      idCin: { 
        type: String, 
        // unique: true,
        required: true,
        enum: ["شخص طبيعي تونسية", "شخص طبيعي اجنبي", "شخص معنوي"],
        default: "شخص طبيعي تونسية"
      },
      numeroIdentite: { 
        type: String,
        required: function() {
          return this.Motivation.idCin === "شخص طبيعي تونسية";
        }
      },
      numeroPasseport: { 
        type: String,
        required: function() {
          return this.Motivation.idCin === "شخص طبيعي اجنبي";
        }
      },
      numeroRegistreCommerce: { 
        type: String,
        required: function() {
          return this.Motivation.idCin === "شخص معنوي";
        }
      },
      Telephone: { type: Number, required: true },
      email: { type: String, required: true },
      InstituName: { type: String, required: true },
      PersonalAddress: { type: String, required: true }
    },
    PropertyID: {
      PropertyAddress: { type: String, required: true },
      State2: { 
        type: String, 
        required: true,
        enum: stateEnum
      },
      Dependency2: { type: String, required: true },
      propertyUsageFormats: {
        type: [{
          format: {
            type: String,
            enum: propertyUsageFormatsEnum,
            required: true
          },
          otherDetails: { 
            type: String,
            required: function() {
              return this.format === "حالة اخرى اذكرها";
            }
          },
          pdfFile: { 
            type: String,
            required: true
          }
        }],
        required: true
      },
      totalPropertyArea: { 
        type: Number,
        required: true,
        min: 180,
        max: 300
      },
      gymRoom: {
        exists: { type: String, enum: ["نعم", "لا"], required: true },
        numberOfRooms: { 
          type: Number,
          required: function() {
            return this.PropertyID.gymRoom.exists === "نعم";
          }
        },
        area: { 
          type: Number,
          required: function() {
            return this.PropertyID.gymRoom.exists === "نعم";
          }
        }
      },
      swimmingPool: {
        exists: { type: String, enum: ["نعم", "لا"], required: true },
        numberOfRooms: { 
          type: Number,
          required: function() {
            return this.PropertyID.swimmingPool.exists === "نعم";
          }
        },
        area: { 
          type: Number,
          required: function() {
            return this.PropertyID.swimmingPool.exists === "نعم";
          }
        }
      },
      changingRooms: {
        exists: { type: String, enum: ["نعم", "لا"], required: true },
        numberOfRooms: { 
          type: Number,
          required: function() {
            return this.PropertyID.changingRooms.exists === "نعم";
          }
        },
        area: { 
          type: Number,
          required: function() {
            return this.PropertyID.changingRooms.exists === "نعم";
          }
        }
      },
      sanitaryUnits: {
        exists: { type: String, enum: ["نعم", "لا"], required: true },
        numberOfRooms: { 
          type: Number,
          required: function() {
            return this.PropertyID.sanitaryUnits.exists === "نعم";
          }
        },
        area: { 
          type: Number,
          required: function() {
            return this.PropertyID.sanitaryUnits.exists === "نعم";
          }
        }
      },
      storageSpace: {
        exists: { type: String, enum: ["نعم", "لا"], required: true },
        area: { 
          type: Number,
          required: function() {
            return this.PropertyID.storageSpace.exists === "نعم";
          }
        }
      },
      outdoorSpace: {
        exists: { type: String, enum: ["نعم", "لا"], required: true },
        area: { 
          type: Number,
          required: function() {
            return this.PropertyID.outdoorSpace.exists === "نعم";
          }
        }
      },
      carShelter: {
        exists: { type: String, enum: ["نعم", "لا"], required: true },
        area: { 
          type: Number,
          required: function() {
            return this.PropertyID.carShelter.exists === "نعم";
          }
        }
      }
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Sport', SportSchema);