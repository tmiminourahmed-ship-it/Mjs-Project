const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const multer = require('multer');
const path = require('path');
const cors = require('cors');
const Sport = require('./models/SoprtModel'); // Import the Sport model
const DebutSport = require('./models/DebutSport'); // Import the DebutSport model
 
const app = express();
app.use(bodyParser.json());
app.use(cors());

dotenv.config();

const PORT = process.env.PORT || 7000;
const MONGOURL = process.env.MONGO_URL;
mongoose
  .connect(MONGOURL)
  .then(() => {
    console.log("DB connected successfully");
    app.listen(PORT, () => {
      console.log(`Server is running on port : ${PORT}`);
    });
  })
  .catch((error) => console.log(error));

// Multer configuration for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage: storage });
const uploadMultiple = multer({ storage: storage }).array('pdfFiles', 9); // Jusqu'à 9 fichiers
//________________________________________________________________________________
app.post('/api/invsport', upload.single('pdfFile'), async (req, res) => {
  try {
    const data = JSON.parse(req.body.data);
    data.PropertyID.propertyUsageFormats[0].pdfFile = req.file.path;
    const newUser = new Sport(data);
    await newUser.save();
    res.status(200).json({ message: 'User created successfully', file: req.file });
  } catch (error) {
    console.error("Error in form submission:", error);
    res.status(500).json({ errorMessage: "حدث خطأ أثناء إرسال البيانات" });
  }
});
app.get('/api/invsport', async (req, res) => {
  try {
    const users = await Sport.find(); // Récupère tous les utilisateurs
    res.status(200).json(users);
  } catch (error) {
    console.error("Error fetching data:", error);
    res.status(500).json({ errorMessage: "حدث خطأ أثناء جلب البيانات" });
  }
});
app.get('/api/invsport/total-investors', async (req, res) => {
  try {
      const investorsByYear = await Sport.aggregate([
          {
              $group: {
                  _id: { $year: "$createdAt" },
                  total: { $sum: 1 }
              }
          },
          { $sort: { _id: 1 } } // Tri par année croissante
      ]);

      res.json(investorsByYear);
  } catch (error) {
      console.error("Error counting investors:", error);
      res.status(500).json({ errorMessage: "حدث خطأ أثناء حساب عدد المستثمرين." });
  }
});
app.get('/api/invsport/:id', async (req, res) => {
  try {
    const user = await Sport.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ errorMessage: "المستخدم غير موجود" });
    }
    res.status(200).json(user);
  } catch (error) {
    console.error("Error fetching user:", error);
    res.status(500).json({ errorMessage: "حدث خطأ أثناء جلب البيانات" });
  }
});
//________________________________________________________________________________

app.post('/api/debutSports/upload', uploadMultiple, async (req, res) => {
  try {
    const files = req.files;
    const filePaths = files.map(file => file.path);

    const newDebutSport = new DebutSport({
      fichiersPDF: filePaths
    });
    await newDebutSport.save();

    res.status(201).json({ message: 'Files uploaded successfully', debutSport: newDebutSport });
  } catch (error) {
    console.error("Error uploading files:", error);
    res.status(500).json({ errorMessage: "An error occurred while uploading files" });
  }
});

app.get('/api/debutSports', async (req, res) => {
  try {
    const debutSports = await DebutSport.find();
    res.status(200).json(debutSports);
  } catch (error) {
    console.error("Error fetching documents:", error);
    res.status(500).json({ errorMessage: "An error occurred while fetching documents" });
  }
});

// Serve static files from the "uploads" directory
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Other routes
app.use("/api/investors", require('./routes/InvestorRoutes'));
app.use("/api/spatial", require('./routes/InvestorRoutesSpatial'));
app.use("/api/InvLoisir", require('./routes/InvLoisirJeunRoutes'));
app.use("/api/auth", require('./routes/AuthRoutes'));
app.use("/api/admis", require('./routes/AdmisRoutes'));
app.use("/api/contact", require('./routes/contactRoutes'));