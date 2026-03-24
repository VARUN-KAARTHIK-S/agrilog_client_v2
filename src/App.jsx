import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { getCrops, getAllCrops, createCrop, updateCrop, deleteCrop, getRecords, getAllRecords, createRecord, updateRecord, deleteRecord, getExpenses, getAllExpenses, createExpense, updateExpense, deleteExpense, getVegetables, createVegetable, updateVegetable, deleteVegetable, login, signup, getTractorOwners, createTractorOwner, updateTractorOwner, deleteTractorOwner, getTractorRecords, getAllTractorRecords, createTractorRecord, updateTractorRecord, patchTractorRecordPaid, deleteTractorRecord, getFarmLocations, createFarmLocation, updateFarmLocation, deleteFarmLocation } from './api';

const DEFAULT_VEGETABLES = [
  { name: 'Tomato', icon: '🍅', unitName: 'Box', commissionPerUnit: 44 },
];

const TRANSLATIONS = {
  en: {
    dashboard: "Dashboard",
    settings: "Settings",
    language: "Language",
    darkMode: "Dark Mode",
    revenue: "Total Revenue",
    expenses: "Total Expenses",
    profit: "Net Profit",
    back: "← Back",
    logout: "Logout",
    export: "Export Records",
    vegetables: "Your Vegetables",
    market: "Market",
    local: "Local",
    billRec: "Bill Received?",
    settled: "Settled",
    pending: "Pending",
    edit: "Edit",
    delete: "Delete",
    save: "Save",
    crops: "Crops",
    newCrop: "New Crop",
    noCropsYetFor: "No crops yet for",
    clickNewCropToStartTracking: "Click \"+ New Crop\" to start tracking!",
    active: "Active",
    completed: "Completed",
    planted: "Planted",
    created: "Created",
    openDiary: "Open Diary",
    diary: "Diary",
    hideExpenses: "Hide Expenses",
    showExpenses: "Show Expenses",
    reopenCrop: "Re-open Crop",
    closeCrop: "Close Crop",
    expense: "Expense",
    localSale: "Local Sale",
    addVeg: "Add Vegetable",
    vegName: "Vegetable Name",
    vegNamePlaceholder: "e.g. Tomato, Ginger, Cabbage...",
    emojiIcon: "Emoji Icon",
    unitNameLabel: "Unit Name",
    unitNamePlaceholder: "e.g. Box, Bag, KG",
    defaultComm: "Default Commission per Unit (₹)",
    commPlaceholder: "e.g. 44",
    cancel: "Cancel",
    createVeg: "Create Vegetable",
    updateVeg: "Update Vegetable",
    diaryTitle: "Record Diary",
    date: "Date",
    type: "Type",
    rateHeader: "Rate (Rs.)",
    commHeader: "Comm. (Rs.)",
    netTotalLabel: "Net Total (Rs.)",
    statusHeader: "Status",
    noRecords: "No records yet.",
    noExpenses: "No expenses yet.",
    cropName: "Crop Name",
    cropNamePlaceholder: "e.g. Summer 2026, Season 2...",
    plantedDate: "Planted Date",
    category: "Category",
    details: "Details",
    amount: "Amount (₹)",
    income: "Income",
    dataReports: "Data & Reports",
    downloadReport: "Download your market diary in Excel format",
    account: "Account",
    manageProfile: "Manage your farm profile",
    appVersion: "App Version",
    seasonEdition: "2026 Season Edition",
    viewCrops: "View Crops",
    unit: "Unit",
    confirmDeleteVeg: "Final warning: This will delete ALL crops and records for this vegetable. Proceed?",
    confirmDeleteCrop: "Final warning: Delete this crop and ALL its records?",
    confirmDeleteRecord: "Delete this record?",
    confirmDeleteExpense: "Delete this expense?",
    promptPassword: "Enter your password to confirm deletion:",
    errorPassword: "Incorrect password. Access denied.",
    errorSave: "Failed to save record",
    errorDelete: "Failed to delete",
    errorVegetable: "Failed to save vegetable",
    errorCrop: "Failed to create crop",
    marketSale: "Market Sale",
    applyComm: "Apply Commission?",
    quantity: "Quantity",
    ratePer: "Rate per",
    totalPrice: "Total Price (₹)",
    wholeSale: "Whole Sale",
    origMarketTotal: "Original Market Total",
    currentSum: "Current Sum",
    addLot: "+ Add Another Quantity Lot",
    commission: "Commission",
    fixedTotal: "Whole Sale (Fixed Total)",
    totalUnits: "Total Units",
    grossTotal: "Gross Total",
    netTotal: "Net Total",
    updateRecord: "Update Record",
    addRecord: "Add Record",
    grossAmountPlaceholder: "Gross amount",
    pricePerUnitPlaceholder: "Price/unit",
    totalCommAmountPlaceholder: "Total commission amount",
    commPerUnitPlaceholder: "Commission per unit",
    fixed: "Fixed",
    manure: "Manure (Fertilizer)",
    labour: "Labour (Workers)",
    pesticides: "Pesticides (Sprays)",
    transport: "Transport",
    seeds: "Seeds",
    other: "Other",
    addExpense: "Add Expense",
    updateExpense: "Update Expense",
    expenseTitle: "Expense",
    welcomeBack: "Welcome back to your diary",
    createAccount: "Create your farm account",
    loginTitle: "Login",
    signupTitle: "Sign Up",
    usernameLabel: "Username",
    passwordLabel: "Password",
    usernamePlaceholder: "Enter username",
    passwordPlaceholder: "Enter password",
    alreadyHaveAccount: "Already have an account?",
    dontHaveAccount: "Don't have an account?",
    signupBtn: "Signup",
    loginBtn: "Login",
    accountCreated: "Account created! Please login.",
    somethingWentWrong: "Something went wrong",
    exportOptions: "Export Options",
    selectCrop: "Select Crop",
    allCrops: "All Crops",
    includeExpenses: "Include Expenses?",
    exportBtn: "Export Report",
    saleType: "Sale Type",
    market: "Market",
    local: "Local",
    tractor: "Tractor",
    tractorOwners: "Tractor Owners",
    addTractorOwner: "Add Tractor Owner",
    ownerName: "Owner Name",
    ploughTypes: "Types of Plough",
    addPloughType: "Add Plough Type",
    addPloughRecord: "Add New Plough",
    timeInHrs: "Time (in hrs)",
    betta: "Betta (₹)",
    farmDetails: "Farm Details",
    farmLocation: "Farm Location",
    addFarmLocation: "Add Farm Location",
    ploughRate: "Rate/Hr (₹)",
    ploughName: "Plough Name",
    tractorOwnerDetails: "Tractor Owner Details"
  },
  ta: {
    dashboard: "தகவல் பலகை",
    settings: "அமைப்புகள்",
    language: "மொழி",
    darkMode: "இருண்ட பயன்முறை",
    revenue: "வருவாய்",
    expenses: "செலவுகள்",
    profit: "நிகர லாபம்",
    back: "← பின்செல்",
    logout: "வெளியேறு",
    export: "பதிவுகளை ஏற்றுமதி செய்",
    vegetables: "உங்கள் காய்கறிகள்",
    market: "சந்தை",
    local: "உள்ளூர்",
    billRec: "பில் பெறப்பட்டதா?",
    settled: "தீர்க்கப்பட்டது",
    pending: "நிலுவையில் உள்ளது",
    edit: "திருத்து",
    delete: "நீக்கு",
    save: "சேமி",
    crops: "பயிர்கள்",
    newCrop: "புதிய பயிர்",
    noCropsYetFor: "இன்னும் பயிர்கள் இல்லை",
    clickNewCropToStartTracking: "\"+ புதிய பயிர்\" என்பதைக் கிளிக் செய்யவும்!",
    active: "செயலில் உள்ளது",
    completed: "முடிந்தது",
    planted: "நடப்பட்டது",
    created: "உருவாக்கப்பட்டது",
    openDiary: "டைரியைத் திற",
    diary: "டைரி",
    hideExpenses: "செலவுகளை மறை",
    showExpenses: "செலவுகளைக் காட்டு",
    reopenCrop: "பயிரை மீண்டும் திற",
    closeCrop: "பயிரை முடி",
    expense: "செலவு",
    localSale: "உள்ளூர் விற்பனை",
    addVeg: "காய்கறியைச் சேர்",
    vegName: "காய்கறி பெயர்",
    vegNamePlaceholder: "எ.கா. தக்காளி, இஞ்சி, முட்டைக்கோஸ்...",
    emojiIcon: "எமோஜி ஐகான்",
    unitNameLabel: "அளவீட்டுப் பெயர்",
    unitNamePlaceholder: "எ.கா. பெட்டி, மூட்டை, கிலோ",
    defaultComm: "இயல்புநிலை கமிஷன் (₹)",
    commPlaceholder: "எ.கா. 44",
    cancel: "ரத்துசெய்",
    createVeg: "காய்கறியை உருவாக்கு",
    updateVeg: "காய்கறியைப் புதுப்பி",
    diaryTitle: "பதிவு டைரி",
    date: "தேதி",
    type: "வகை",
    rateHeader: "விலை (Rs.)",
    commHeader: "கமிஷன் (Rs.)",
    netTotalLabel: "நிகர மொத்தம் (Rs.)",
    statusHeader: "நிலை",
    noRecords: "இன்னும் பதிவுகள் இல்லை.",
    noExpenses: "இன்னும் செலவுகள் இல்லை.",
    cropName: "பயிர் பெயர்",
    cropNamePlaceholder: "எ.கா. கோடை 2026, பருவம் 2...",
    plantedDate: "நடவு தேதி",
    category: "வகை",
    details: "விவரங்கள்",
    amount: "தொகை (₹)",
    income: "வருமானம்",
    dataReports: "தரவு மற்றும் அறிக்கைகள்",
    downloadReport: "உங்கள் சந்தை டைரியை எக்செல் வடிவத்தில் பதிவிறக்கவும்",
    account: "கணக்கு",
    manageProfile: "உங்கள் பண்ணை சுயவிவரத்தை நிர்வகிக்கவும்",
    appVersion: "பயன்பாட்டு பதிப்பு",
    seasonEdition: "2026 சீசன் பதிப்பு",
    viewCrops: "பயிர்களைப் பார்",
    unit: "அளவீடு",
    confirmDeleteVeg: "இறுதி எச்சரிக்கை: இது இந்த காய்கறியின் அனைத்து பயிர்களையும் பதிவுகளையும் நீக்கும். தொடரவா?",
    confirmDeleteCrop: "இறுதி எச்சரிக்கை: இந்த பயிரையும் அதன் அனைத்து பதிவுகளையும் நீக்கவா?",
    confirmDeleteRecord: "இந்தப் பதிவை நீக்கவா?",
    confirmDeleteExpense: "இந்தச் செலவை நீக்கவா?",
    promptPassword: "நீக்குவதை உறுதிப்படுத்த உங்கள் கடவுச்சொல்லை உள்ளிடவும்:",
    errorPassword: "தவறான கடவுச்சொல். அணுகல் மறுக்கப்பட்டது.",
    errorSave: "பதிவைச் சேமிக்க முடியவில்லை",
    errorDelete: "நீக்க முடியவில்லை",
    errorVegetable: "காய்கறியைச் சேமிக்க முடியவில்லை",
    errorCrop: "பயிரை உருவாக்க முடியவில்லை",
    marketSale: "சந்தை விற்பனை",
    applyComm: "கமிஷன் சேர்க்கவா?",
    quantity: "அளவு",
    ratePer: "விலை ஒரு",
    totalPrice: "மொத்த விலை (₹)",
    wholeSale: "மொத்த விற்பனை",
    origMarketTotal: "அசல் சந்தை மொத்தம்",
    currentSum: "தற்போதைய கூடுதல்",
    addLot: "+ மற்றொரு அளவு தொகுதியைச் சேர்",
    commission: "கமிஷன்",
    fixedTotal: "மொத்த விற்பனை (நிலையான மொத்தம்)",
    totalUnits: "மொத்த அலகுகள்",
    grossTotal: "மொத்த வருவாய்",
    netTotal: "நிகர மொத்தம்",
    updateRecord: "பதிவைப் புதுப்பி",
    addRecord: "பதிவைச் சேமி",
    grossAmountPlaceholder: "மொத்த தொகை",
    pricePerUnitPlaceholder: "விலை/அலகு",
    totalCommAmountPlaceholder: "மொத்த கமிஷன் தொகை",
    commPerUnitPlaceholder: "அலகுக்கான கமிஷன்",
    fixed: "நிலையானது",
    manure: "உரம்",
    labour: "வேலையாட்கள்",
    pesticides: "பூச்சிக்கொல்லி மருந்துகள்",
    transport: "போக்குவரத்து",
    seeds: "விதை",
    other: "மற்றவை",
    addExpense: "செலவைச் சேர்",
    updateExpense: "செலவைப் புதுப்பி",
    expenseTitle: "செலவு",
    welcomeBack: "உங்கள் டைரிக்கு மீண்டும் வரவேற்கிறோம்",
    createAccount: "உங்கள் பண்ணை கணக்கை உருவாக்குங்கள்",
    loginTitle: "உள்நுழைவு",
    signupTitle: "பதிவு செய்க",
    usernameLabel: "பயனர் பெயர்",
    passwordLabel: "கடவுச்சொல்",
    usernamePlaceholder: "பயனர் பெயரை உள்ளிடவும்",
    passwordPlaceholder: "கடவுச்சொல்லை உள்ளிடவும்",
    alreadyHaveAccount: "ஏற்கனவே கணக்கு உள்ளதா?",
    dontHaveAccount: "கணக்கு இல்லையா?",
    signupBtn: "பதிவு செய்க",
    loginBtn: "உள்நுழை",
    accountCreated: "கணக்கு உருவாக்கப்பட்டது! தயவுசெய்து உள்நுழையவும்.",
    somethingWentWrong: "ஏதோ தவறு நடந்துவிட்டது",
    exportOptions: "பதிவிறக்க மெனு",
    selectCrop: "பயிரைத் தேர்ந்தெடுக்கவும்",
    allCrops: "அனைத்து பயிர்கள்",
    includeExpenses: "செலவுகளையும் சேர்க்கவா?",
    exportBtn: "பதிவிறக்கவும்",
    saleType: "விற்பனை வகை",
    market: "சந்தை",
    local: "உள்ளூர்",
    tractor: "டிராக்டர்",
    tractorOwners: "டிராக்டர் உரிமையாளர்கள்",
    addTractorOwner: "உரிமையாளரைச் சேர்",
    ownerName: "உரிமையாளர் பெயர்",
    ploughTypes: "உழவு வகைகள்",
    addPloughType: "உழவு வகையைச் சேர்",
    addPloughRecord: "புதிய உழவு சேர்",
    timeInHrs: "நேரம் (மணிநேரத்தில்)",
    betta: "பேட்டா (₹)",
    farmDetails: "பண்ணை விவரங்கள்",
    farmLocation: "பண்ணை இடம்",
    addFarmLocation: "பண்ணை இடத்தை சேர்",
    ploughRate: "மணிக்கு விலை (₹)",
    ploughName: "உழவு பெயர்",
    tractorOwnerDetails: "உரிமையாளர் விவரங்கள்"
  }
};

export default function App() {
  const [view, setView] = useState('dashboard');        // dashboard | crops | detail
  const [currentVeg, setCurrentVeg] = useState(null);
  const [currentCrop, setCurrentCrop] = useState(null);
  const [crops, setCrops] = useState([]);
  const [allCrops, setAllCrops] = useState([]);
  const [vegetables, setVegetables] = useState([]);
  const [records, setRecords] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false);
  const [isVegModalOpen, setIsVegModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [editingExpense, setEditingExpense] = useState(null);
  const [editingVeg, setEditingVeg] = useState(null);
  const [isCropModalOpen, setIsCropModalOpen] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [stats, setStats] = useState({ revenue: 0, boxes: 0, totalExpenses: 0 });
  const [darkMode, setDarkMode] = useState(localStorage.getItem('theme') === 'dark');
  const [language, setLanguage] = useState(localStorage.getItem('language') || 'en');
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));

  // Tractor state
  const [tractorOwners, setTractorOwners] = useState([]);
  const [currentTractorOwner, setCurrentTractorOwner] = useState(null);
  const [tractorRecords, setTractorRecords] = useState([]);
  const [farmLocations, setFarmLocations] = useState([]);
  const [isTractorOwnerModalOpen, setIsTractorOwnerModalOpen] = useState(false);
  const [isTractorRecordModalOpen, setIsTractorRecordModalOpen] = useState(false);
  const [isTractorPaymentModalOpen, setIsTractorPaymentModalOpen] = useState(false);
  const [isFarmLocationModalOpen, setIsFarmLocationModalOpen] = useState(false);
  const [editingTractorOwner, setEditingTractorOwner] = useState(null);
  const [editingTractorRecord, setEditingTractorRecord] = useState(null);


  const t = TRANSLATIONS[language];

  useEffect(() => {
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
    localStorage.setItem('language', language);
    if (darkMode) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [darkMode, language]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
      fetchStats();
      fetchVegetables();
      fetchTractorOwners();
      fetchAllCrops();
    } else {
      localStorage.removeItem('user');
    }
  }, [user]);

  useEffect(() => { if (user && currentVeg) fetchCrops(); }, [currentVeg, user]);
  useEffect(() => { if (user && currentCrop) fetchRecords(); }, [currentCrop, user]);
  useEffect(() => { if (user && currentTractorOwner) fetchTractorRecords(); }, [currentTractorOwner, user]);

  const fetchStats = async () => {
    if (!user) return;
    try {
      const recRes = await getAllRecords(user._id);
      const expRes = await getExpenses(null, user._id);
      const allRecs = recRes.data;
      const allExps = expRes.data || [];

      const revenue = allRecs.filter(r => r.rate > 0).reduce((s, r) => s + r.total, 0);
      const totalExpenses = allExps.reduce((s, e) => s + (Number(e.amount) || 0), 0);

      setStats({
        revenue,
        boxes: allRecs.reduce((s, r) => s + r.boxes, 0),
        totalExpenses
      });
    } catch (err) { console.error(err); }
  };

  const fetchVegetables = async () => {
    if (!user) return;
    try {
      const res = await getVegetables(user._id);
      setVegetables(res.data);
    } catch (err) { console.error(err); }
  };

  const fetchCrops = async () => {
    if (!user || !currentVeg) return;
    try {
      const res = await getCrops(currentVeg.name, user._id);
      setCrops(res.data);
    } catch (err) { console.error(err); }
  };

  const fetchAllCrops = async () => {
    if (!user) return;
    try {
      const res = await getAllCrops(user._id);
      setAllCrops(res.data);
    } catch (err) { console.error(err); }
  };

  const fetchRecords = async () => {
    if (!user || !currentCrop) return;
    try {
      const res = await getRecords(currentCrop._id, user._id);
      setRecords(res.data);
      const expRes = await getExpenses(currentCrop._id, user._id);
      setExpenses(expRes.data);
    } catch (err) { console.error(err); }
  };

  const fetchTractorOwners = async () => {
    if (!user) return;
    try {
      const res = await getTractorOwners(user._id);
      setTractorOwners(res.data);
    } catch (err) { console.error(err); }
  };

  const fetchTractorRecords = async () => {
    if (!user || !currentTractorOwner) return;
    try {
      const res = await getTractorRecords(user._id, currentTractorOwner._id);
      setTractorRecords(res.data);
    } catch (err) { console.error(err); }
  };

  const fetchFarmLocations = async () => {
    if (!user) return;
    try {
      const res = await getFarmLocations(user._id);
      setFarmLocations(res.data);
    } catch (err) { console.error(err); }
  };

  // Navigation
  const openCrops = (veg) => { setCurrentVeg(veg); setView('crops'); };
  const openDetail = (crop) => { setCurrentCrop(crop); setView('detail'); };
  const goToCrops = () => { setView('crops'); setCurrentCrop(null); fetchCrops(); };
  const goToDashboard = () => { setView('dashboard'); setCurrentVeg(null); setCurrentCrop(null); setCurrentTractorOwner(null); fetchStats(); fetchVegetables(); };
  const goToTractorOwners = () => { setView('tractorOwners'); setCurrentTractorOwner(null); fetchTractorOwners(); fetchFarmLocations(); };
  const openTractorDetail = (owner) => { setCurrentTractorOwner(owner); setView('tractorDetail'); };

  // Crop actions
  const handleCreateCrop = async (data) => {
    console.log('🌱 Creating crop with data:', { veg: currentVeg, userId: user?._id, ...data });
    try {
      if (!user?._id) throw new Error('User not logged in');
      await createCrop({ veg: currentVeg.name, userId: user._id, ...data });
      fetchCrops();
      setIsCropModalOpen(false);
    } catch (err) {
      console.error(err);
      alert(t.errorCrop + ': ' + (err.response?.data?.message || err.message));
    }
  };

  const handleUpdateCrop = async (id, data) => {
    try {
      await updateCrop(id, { ...data, userId: user._id });
      const res = await getCrops(currentVeg.name, user._id);
      setCrops(res.data);
      // Update current crop reference if we are looking at it
      if (currentCrop && currentCrop._id === id) {
        setCurrentCrop({ ...currentCrop, ...data });
      }
    } catch (err) { alert(t.errorDelete); }
  };

  const handleDeleteCrop = async (id) => {
    const password = window.prompt(t.promptPassword);
    if (password === null) return;

    try {
      await login({ username: user.username, password });
      if (window.confirm(t.confirmDeleteCrop)) {
        await deleteCrop(id);
        fetchCrops();
        fetchStats();
      }
    } catch (err) {
      alert(t.errorPassword);
    }
  };

  // Record actions
  const handleSaveRecord = async (data) => {
    try {
      if (editingRecord && editingRecord._id) {
        await updateRecord(editingRecord._id, { ...data, userId: user._id, veg: currentVeg.name, cropId: currentCrop._id });
      } else {
        await createRecord({ ...data, userId: user._id, veg: currentVeg.name, cropId: currentCrop._id });
      }
      fetchRecords();
      fetchStats();
      setIsModalOpen(false);
      setEditingRecord(null);
    } catch (err) {
      console.error(err);
      alert(t.errorSave + ': ' + (err.response?.data?.message || err.message));
    }
  };

  const handleEditRecord = (record) => {
    setEditingRecord(record);
    setIsModalOpen(true);
  };

  const handleDeleteRecord = async (id) => {
    if (window.confirm(t.confirmDeleteRecord)) {
      try {
        await deleteRecord(id);
        fetchRecords();
        fetchStats();
      } catch (err) { alert(t.errorDelete); }
    }
  };

  // Expense actions
  const handleSaveExpense = async (data) => {
    try {
      if (editingExpense && editingExpense._id) {
        await updateExpense(editingExpense._id, { ...data, userId: user._id, cropId: currentCrop._id });
      } else {
        await createExpense({ ...data, userId: user._id, cropId: currentCrop._id });
      }
      fetchRecords();
      fetchStats();
      setIsExpenseModalOpen(false);
      setEditingExpense(null);
    } catch (err) { alert(t.errorSave); }
  };

  const handleEditExpense = (expense) => {
    setEditingExpense(expense);
    setIsExpenseModalOpen(true);
  };

  const handleDeleteExpense = async (id) => {
    if (window.confirm(t.confirmDeleteExpense)) {
      try {
        await deleteExpense(id);
        fetchRecords();
        fetchStats();
      } catch (err) { alert(t.errorDelete); }
    }
  };

  // Vegetable actions
  const handleSaveVegetable = async (data) => {
    try {
      if (editingVeg && editingVeg._id) {
        await updateVegetable(editingVeg._id, { ...data, userId: user._id });
      } else {
        await createVegetable({ ...data, userId: user._id });
      }
      fetchVegetables();
      setIsVegModalOpen(false);
      setEditingVeg(null);
    } catch (err) { alert(t.errorVegetable); }
  };

  const handleDeleteVegetable = async (id) => {
    const password = window.prompt(t.promptPassword);
    if (password === null) return; // User cancelled

    try {
      // Verify password by re-logging in
      await login({ username: user.username, password });

      if (window.confirm(t.confirmDeleteVeg)) {
        await deleteVegetable(id);
        fetchVegetables();
        goToDashboard();
      }
    } catch (err) {
      alert(t.errorPassword);
    }
  };

  // Tractor actions
  const handleSaveTractorOwner = async (data) => {
    try {
      if (editingTractorOwner && editingTractorOwner._id) {
        await updateTractorOwner(editingTractorOwner._id, { ...data, userId: user._id });
      } else {
        await createTractorOwner({ ...data, userId: user._id });
      }
      fetchTractorOwners();
      setIsTractorOwnerModalOpen(false);
      setEditingTractorOwner(null);
    } catch (err) { console.error(err); alert('Failed to save tractor owner'); }
  };

  const handleDeleteTractorOwner = async (id) => {
    if (window.confirm('Delete this tractor owner and all their records?')) {
      try {
        await deleteTractorOwner(id);
        fetchTractorOwners();
        goToDashboard();
      } catch (err) { alert('Failed to delete'); }
    }
  };

  const handleSaveTractorRecord = async (data) => {
    try {
      // Convert hours + minutes to decimal timeInHrs, skip for payment
      let timeInHrs = 0;
      if (data.type !== 'payment') {
         timeInHrs = (Number(data.hours) || 0) + (Number(data.minutes) || 0) / 60;
      }
      const payload = { ...data, timeInHrs, userId: user._id, ownerId: currentTractorOwner._id };
      if (editingTractorRecord && editingTractorRecord._id) {
        await updateTractorRecord(editingTractorRecord._id, payload);
      } else {
        await createTractorRecord(payload);
      }
      fetchTractorRecords();
      setIsTractorRecordModalOpen(false);
      setIsTractorPaymentModalOpen(false);
      setEditingTractorRecord(null);
    } catch (err) { alert('Failed to save tractor record'); }
  };

  const handleDeleteTractorRecord = async (id) =>
 {
    if (window.confirm('Delete this tractor record?')) {
      try {
        await deleteTractorRecord(id);
        fetchTractorRecords();
      } catch (err) { alert('Failed to delete'); }
    }
  };

  const handleTogglePaid = async (id, paid) => {
    try {
      await patchTractorRecordPaid(id, paid);
      fetchTractorRecords();
    } catch (err) { alert('Failed to update paid status'); }
  };

  const handleSaveFarmLocation = async (name) => {
    try {
      await createFarmLocation({ name, userId: user._id });
      fetchFarmLocations();
    } catch (err) { alert('Failed to save farm location'); }
  };

  const handleUpdateFarmLocation = async (id, name) => {
    try {
      await updateFarmLocation(id, { name });
      fetchFarmLocations();
    } catch (err) { alert('Failed to update farm location'); }
  };

  const handleDeleteFarmLocation = async (id) => {
    if (window.confirm('Delete this farm location?')) {
      try {
        await deleteFarmLocation(id);
        fetchFarmLocations();
      } catch (err) { alert('Failed to delete farm location'); }
    }
  };

  const handleExportData = async (options = { exportType: 'farm', cropId: 'all', includeExpenses: true }) => {
    try {
      if (options.exportType === 'tractor') {
        const res = await getAllTractorRecords(user._id);
        const allRecords = res.data;

        const rows = [];
        rows.push([t.date, t.farmLocation, t.ownerName, t.ploughName, t.timeInHrs, t.ploughRate, t.betta, t.amount]);

        allRecords.forEach(r => {
          rows.push([
            format(new Date(r.date), 'dd-MM-yyyy'),
            r.farmLocation || '-',
            r.ownerId?.name || '-',
            r.ploughName,
            r.timeInHrs,
            r.ratePerHour || '',
            r.betta || '',
            r.totalAmount || 0
          ]);
        });

        const BOM = '\uFEFF';
        const sepHeader = 'sep=,\n';
        const csvContent = rows.map(e => e.map(val => `"${String(val).replace(/"/g, '""')}"`).join(",")).join("\n");
        const blob = new Blob([BOM + sepHeader + csvContent], { type: 'text/csv;charset=utf-8' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `agrilog_tractor_report_${format(new Date(), 'yyyy_MM_dd')}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setIsExportModalOpen(false);
        return;
      }

      let recordsToExport = [];
      let expensesToExport = [];

      if (options.cropId === 'all') {
        const res = await getAllRecords(user._id);
        recordsToExport = res.data;
        if (options.includeExpenses) {
          const expRes = await getAllExpenses(user._id);
          expensesToExport = expRes.data;
        }
      } else {
        const res = await getRecords(options.cropId, user._id);
        recordsToExport = res.data;
        if (options.includeExpenses) {
          const expRes = await getExpenses(options.cropId, user._id);
          expensesToExport = expRes.data;
        }
      }

      const rows = [];
      // Header
      rows.push([t.date, t.type, t.details || 'Details', t.quantity, t.rateHeader, 'Wholesale?', t.commission, t.netTotalLabel, t.statusHeader]);

      // Prepend Expenses if selected
      if (options.includeExpenses && expensesToExport.length > 0) {
        const catMap = {
          'Manure': t.manure,
          'Labour': t.labour,
          'Pesticides': t.pesticides,
          'Transport': t.transport,
          'Seeds': t.seeds,
          'Other': t.other
        };

        expensesToExport.forEach(e => {
          rows.push([
            format(new Date(e.date), 'dd-MM-yyyy'),
            t.expense,
            `${catMap[e.category] || e.category}: ${e.details}`,
            '', // Qty
            '', // Rate
            '', // Wholesale
            '', // Commission
            e.amount,
            t.settled
          ]);
        });
      }

      // Add Records
      recordsToExport.forEach(r => {
        const dateStr = format(new Date(r.date), 'dd-MM-yyyy');
        const statusStr = r.rate > 0 ? t.settled : t.pending;
        const saleType = r.type === 'market' ? t.market : t.local;

        if (r.lots && r.lots.length > 0) {
          r.lots.forEach((lot, idx) => {
            rows.push([
              dateStr,
              saleType,
              r.veg,
              lot.qty,
              lot.isWholesale ? (Number(lot.rate) / (Number(lot.qty) || 1)).toFixed(2) : (lot.rate || 0),
              lot.isWholesale ? 'Yes' : 'No',
              r.boxes > 0 ? ((r.commission || 0) * (Number(lot.qty) || 0) / r.boxes).toFixed(2) : 0,
              ((lot.isWholesale ? (Number(lot.rate) || 0) : ((Number(lot.rate) || 0) * (Number(lot.qty) || 0))) - (r.boxes > 0 ? ((r.commission || 0) * (Number(lot.qty) || 0) / r.boxes) : 0)).toFixed(2),
              statusStr
            ]);
          });
        } else {
          rows.push([
            dateStr,
            saleType,
            r.veg,
            r.boxes,
            r.rate || 0,
            'No',
            r.commission,
            r.total || 0,
            statusStr
          ]);
        }
      });

      const BOM = '\uFEFF';
      const sepHeader = 'sep=,\n';
      const csvContent = rows.map(e => e.map(val => {
        const cleaned = String(val).replace(/"/g, '""');
        return `"${cleaned}"`;
      }).join(",")).join("\n");

      const blob = new Blob([BOM + sepHeader + csvContent], { type: 'text/csv;charset=utf-8' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.setAttribute('hidden', '');
      a.setAttribute('href', url);
      a.setAttribute('download', `agrilog_report_${format(new Date(), 'yyyy_MM_dd')}.csv`);
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setIsExportModalOpen(false);
    } catch (err) { alert('Export failed'); }
  };

  if (!user) {
    return (
      <AuthView
        darkMode={darkMode}
        onLogin={(userData) => setUser(userData)}
        language={language}
        setLanguage={setLanguage}
        t={t}
      />
    );
  }

  return (
    <div className={`app ${darkMode ? 'dark' : ''}`}>
      {/* Sidebar */}
      <nav className="sidebar">
        <div className="logo">
          <div className="logo-icon">🌿</div>
          <h1>AgriLog</h1>
        </div>
        <button className={`nav-btn ${view === 'dashboard' ? 'active' : ''}`} onClick={goToDashboard}>
          <span>📊</span> <span>{t.dashboard}</span>
        </button>
        <button className={`nav-btn ${(view === 'tractorOwners' || view === 'tractorDetail') ? 'active' : ''}`} onClick={goToTractorOwners}>
          <span>🚜</span> <span>{t.tractor}</span>
        </button>
        <button className={`nav-btn ${view === 'settings' ? 'active' : ''}`} onClick={() => setView('settings')}>
          <span>⚙️</span> <span>{t.settings}</span>
        </button>
        <div className="sidebar-footer">© {new Date().getFullYear()} AgriLog</div>
      </nav>

      {/* Main Content */}
      <main className="main">
        {view === 'dashboard' && (
          <Dashboard
            vegetables={vegetables}
            stats={stats}
            userId={user?._id}
            onSelect={openCrops}
            onAddVeg={() => { setEditingVeg(null); setIsVegModalOpen(true); }}
            onEditVeg={(v) => { setEditingVeg(v); setIsVegModalOpen(true); }}
            onDeleteVeg={handleDeleteVegetable}
            onReorderVeg={(ordered) => {
              const key = `veg_order_${user._id}`;
              localStorage.setItem(key, JSON.stringify(ordered.map(v => v._id)));
              setVegetables(ordered);
            }}
            t={t}
          />
        )}
        {view === 'crops' && (
          <CropsView
            veg={currentVeg}
            crops={crops}
            userId={user?._id}
            onBack={goToDashboard}
            onSelect={openDetail}
            onAdd={() => setIsCropModalOpen(true)}
            onDelete={handleDeleteCrop}
            onToggleStatus={(id, status) => handleUpdateCrop(id, { status })}
            onReorderCrop={(ordered) => {
              const key = `crop_order_${user._id}_${currentVeg?.name}`;
              localStorage.setItem(key, JSON.stringify(ordered.map(c => c._id)));
              setCrops(ordered);
            }}
            t={t}
          />
        )}
        {view === 'settings' && (
          <SettingsView
            darkMode={darkMode}
            onToggleTheme={() => setDarkMode(!darkMode)}
            language={language}
            onSetLanguage={setLanguage}
            onBack={goToDashboard}
            onLogout={() => { setUser(null); setView('dashboard'); }}
            onExport={() => setIsExportModalOpen(true)}
            t={t}
          />
        )}
        {view === 'detail' && (
          <Detail
            vegetable={currentVeg}
            crop={currentCrop}
            records={records}
            expenses={expenses}
            onBack={goToCrops}
            onAdd={() => { setEditingRecord(null); setIsModalOpen(true); }}
            onAddIncome={() => { setEditingRecord({ type: 'income' }); setIsModalOpen(true); }}
            onAddExpense={() => { setEditingExpense(null); setIsExpenseModalOpen(true); }}
            onExport={() => setIsExportModalOpen(true)}
            onEdit={handleEditRecord}
            onEditExpense={handleEditExpense}
            onDelete={handleDeleteRecord}
            onDeleteExpense={handleDeleteExpense}
            onToggleStatus={(status) => handleUpdateCrop(currentCrop._id, { status })}
            t={t}
          />
        )}
        {view === 'tractorOwners' && (
          <TractorDashboard
            owners={tractorOwners}
            farmLocations={farmLocations}
            onSelect={openTractorDetail}
            onAdd={() => { setEditingTractorOwner(null); setIsTractorOwnerModalOpen(true); }}
            onEdit={(o) => { setEditingTractorOwner(o); setIsTractorOwnerModalOpen(true); }}
            onDelete={handleDeleteTractorOwner}
            onManageFarmLocations={() => setIsFarmLocationModalOpen(true)}
            onBack={goToDashboard}
            t={t}
          />
        )}
        {view === 'tractorDetail' && (
          <TractorDetail
            owner={currentTractorOwner}
            records={tractorRecords}
            farmLocations={farmLocations}
            onBack={goToTractorOwners}
            onAddRecord={() => { setEditingTractorRecord(null); setIsTractorRecordModalOpen(true); }}
            onAddPayment={() => { setEditingTractorRecord(null); setIsTractorPaymentModalOpen(true); }}
            onEditRecord={(r) => {
              if (r.type === 'payment') {
                 setEditingTractorRecord(r); setIsTractorPaymentModalOpen(true); 
              } else {
                 setEditingTractorRecord(r); setIsTractorRecordModalOpen(true); 
              }
            }}
            onAddFarmLocation={() => setIsFarmLocationModalOpen(true)}
            onDeleteRecord={handleDeleteTractorRecord}
            onTogglePaid={handleTogglePaid}
            onExport={() => setIsExportModalOpen(true)}
            t={t}
          />
        )}
      </main>

      {isCropModalOpen && (
        <CropModal
          veg={currentVeg?.name}
          onClose={() => setIsCropModalOpen(false)}
          onSubmit={handleCreateCrop}
          t={t}
        />
      )}

      {isModalOpen && (
        <EntryModal
          vegetable={currentVeg}
          initialData={editingRecord}
          onClose={() => { setIsModalOpen(false); setEditingRecord(null); }}
          onSubmit={handleSaveRecord}
          t={t}
        />
      )}

      {isExpenseModalOpen && (
        <ExpenseModal
          initialData={editingExpense}
          onClose={() => { setIsExpenseModalOpen(false); setEditingExpense(null); }}
          onSubmit={handleSaveExpense}
          t={t}
        />
      )}

      {isExportModalOpen && (
        <ExportModal
          crops={allCrops}
          onClose={() => setIsExportModalOpen(false)}
          onExport={handleExportData}
          t={t}
        />
      )}

      {isVegModalOpen && (
        <VegModal
          initialData={editingVeg}
          onClose={() => { setIsVegModalOpen(false); setEditingVeg(null); }}
          onSubmit={handleSaveVegetable}
          t={t}
        />
      )}

      {isTractorOwnerModalOpen && (
        <TractorOwnerModal
          initialData={editingTractorOwner}
          onClose={() => { setIsTractorOwnerModalOpen(false); setEditingTractorOwner(null); }}
          onSubmit={handleSaveTractorOwner}
          t={t}
        />
      )}

      {isTractorRecordModalOpen && (
        <TractorRecordModal
          owner={currentTractorOwner}
          initialData={editingTractorRecord}
          farmLocations={farmLocations}
          onClose={() => { setIsTractorRecordModalOpen(false); setEditingTractorRecord(null); }}
          onSubmit={handleSaveTractorRecord}
          t={t}
        />
      )}

      {isTractorPaymentModalOpen && (
        <TractorPaymentModal
          initialData={editingTractorRecord}
          onClose={() => { setIsTractorPaymentModalOpen(false); setEditingTractorRecord(null); }}
          onSubmit={handleSaveTractorRecord}
          t={t}
        />
      )}

      {isFarmLocationModalOpen && (
        <FarmLocationModal
          farmLocations={farmLocations}
          onClose={() => setIsFarmLocationModalOpen(false)}
          onAdd={handleSaveFarmLocation}
          onUpdate={handleUpdateFarmLocation}
          onDelete={handleDeleteFarmLocation}
          t={t}
        />
      )}
    </div>
  );
}

/* ===== AUTH VIEW (LOGIN / SIGNUP) ===== */
function AuthView({ darkMode, onLogin, language, setLanguage, t }) {
  const [isSignup, setIsSignup] = useState(false);
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (isSignup) {
        await signup(form);
        setIsSignup(false);
        alert(t.accountCreated);
      } else {
        const res = await login(form);
        onLogin(res.data);
      }
    } catch (err) {
      setError(err.response?.data?.message || t.somethingWentWrong);
    }
  };

  return (
    <div className={`app ${darkMode ? 'dark' : ''}`} style={{ justifyContent: 'center', alignItems: 'center', position: 'relative' }}>
      {/* Top Language Switcher for login page */}
      <div style={{ position: 'absolute', top: '20px', right: '20px' }}>
        <button
          onClick={() => setLanguage(language === 'en' ? 'ta' : 'en')}
          className="btn btn-outline"
          style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}
        >
          {language === 'en' ? 'தமிழ்' : 'English'}
        </button>
      </div>

      <div className="modal" style={{ animation: 'none', width: '95%', maxWidth: '380px', border: '1px solid var(--border-color)' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div className="logo-icon" style={{ margin: '0 auto 1rem' }}>🌿</div>
          <h2 style={{ color: 'var(--green-dark)' }}>AgriLog</h2>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            {isSignup ? t.createAccount : t.welcomeBack}
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {error && <div style={{ color: '#e53935', fontSize: '0.85rem', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}

          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <label>{t.usernameLabel}</label>
            <input
              type="text"
              required
              value={form.username}
              onChange={e => setForm({ ...form, username: e.target.value })}
              placeholder={t.usernamePlaceholder}
            />
          </div>

          <div className="form-group" style={{ marginBottom: '1.5rem' }}>
            <label>{t.passwordLabel}</label>
            <input
              type="password"
              required
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              placeholder={t.passwordPlaceholder}
            />
          </div>

          <button type="submit" className="btn btn-green" style={{ width: '100%', padding: '0.8rem' }}>
            {isSignup ? t.signupTitle : t.loginTitle}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.9rem' }}>
          <span style={{ color: 'var(--text-secondary)' }}>
            {isSignup ? t.alreadyHaveAccount : t.dontHaveAccount}
          </span>
          <button
            onClick={() => setIsSignup(!isSignup)}
            style={{
              background: 'none', border: 'none', color: 'var(--green)',
              fontWeight: '650', marginLeft: '0.5rem', cursor: 'pointer'
            }}
          >
            {isSignup ? t.loginBtn : t.signupBtn}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ===== SETTINGS VIEW ===== */
function SettingsView({ darkMode, onToggleTheme, language, onSetLanguage, onBack, onLogout, onExport, t }) {
  return (
    <div className="fade-in">
      <div className="detail-top">
        <div className="detail-left">
          <button className="back-btn" onClick={onBack}>{t.back}</button>
          <h2>{t.settings}</h2>
        </div>
      </div>

      <div className="table-wrap" style={{ padding: '1.5rem' }}>
        {/* Language Selection */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <div>
            <h4 style={{ marginBottom: '0.25rem' }}>{t.language}</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Choose your preferred language</p>
          </div>
          <select
            value={language}
            onChange={(e) => onSetLanguage(e.target.value)}
            style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid var(--border-color)', minWidth: '120px' }}
          >
            <option value="en">English</option>
            <option value="ta">தமிழ் (Tamil)</option>
          </select>
        </div>

        {/* Theme Toggle */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <div>
            <h4 style={{ marginBottom: '0.25rem' }}>{t.darkMode}</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Easier on the eyes at night</p>
          </div>
          <button
            className={`btn ${darkMode ? 'btn-green' : 'btn-outline'}`}
            onClick={onToggleTheme}
            style={{ minWidth: '100px' }}
          >
            {darkMode ? '🌙 Dark' : '☀️ Light'}
          </button>
        </div>

        {/* Data Export */}
        <div style={{ borderTop: '1px solid var(--border-color)', margin: '1.5rem 0', padding: '1.5rem 0' }}>
          <h4 style={{ marginBottom: '0.25rem' }}>{t.dataReports}</h4>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>{t.downloadReport}</p>
          <button className="btn btn-green" onClick={() => onExport()}>
            📥 {t.export}
          </button>
        </div>

        {/* Logout */}
        <div style={{ borderTop: '1px solid var(--border-color)', margin: '1.5rem 0', padding: '1.5rem 0' }}>
          <h4 style={{ marginBottom: '0.25rem' }}>{t.account}</h4>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>{t.manageProfile}</p>
          <button className="btn btn-outline" onClick={onLogout} style={{ color: '#e53935' }}>
            🏃 {t.logout}
          </button>
        </div>

        {/* Version */}
        <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
          <h4 style={{ marginBottom: '0.5rem' }}>{t.appVersion}</h4>
          <p style={{ fontSize: '0.9rem' }}>v1.0.1 — {t.seasonEdition}</p>
        </div>
      </div>
    </div>
  );
}

/* ===== DASHBOARD ===== */
function Dashboard({ vegetables, stats, userId, onSelect, onAddVeg, onEditVeg, onDeleteVeg, onReorderVeg, t }) {
  const [dragIndex, setDragIndex] = useState(null);
  const [dragOverIndex, setDragOverIndex] = useState(null);

  const handleDragStart = (e, index) => {
    setDragIndex(index);
    e.dataTransfer.effectAllowed = 'move';
  };
  const handleDragOver = (e, index) => {
    e.preventDefault();
    setDragOverIndex(index);
  };
  const handleDrop = (e, targetIndex) => {
    e.preventDefault();
    if (dragIndex === null || dragIndex === targetIndex) { setDragIndex(null); setDragOverIndex(null); return; }
    const newList = [...vegetables];
    const [moved] = newList.splice(dragIndex, 1);
    newList.splice(targetIndex, 0, moved);
    onReorderVeg(newList);
    setDragIndex(null);
    setDragOverIndex(null);
  };
  const handleDragEnd = () => { setDragIndex(null); setDragOverIndex(null); };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <h2>{t.dashboard}</h2>
          <p>Track your farm sales across all devices</p>
        </div>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button className="btn btn-green" onClick={onAddVeg}>+ {t.addVeg}</button>
          <div className="date-badge">{format(new Date(), 'dd-MM-yyyy')}</div>
        </div>
      </div>

      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div>
            <div className="stat-label">{t.revenue}</div>
            <div className="stat-value" style={{ color: 'var(--green)' }}>₹{stats.revenue.toLocaleString('en-IN')}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">💸</div>
          <div>
            <div className="stat-label">{t.expenses}</div>
            <div className="stat-value" style={{ color: '#e53935' }}>₹{stats.totalExpenses.toLocaleString('en-IN')}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">✔️</div>
          <div>
            <div className="stat-label">{t.profit}</div>
            <div className="stat-value" style={{ color: 'var(--green-dark)' }}>₹{(stats.revenue - stats.totalExpenses).toLocaleString('en-IN')}</div>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', margin: '1.5rem 0 0.75rem' }}>
        <h3 className="section-title" style={{ margin: 0 }}>{t.vegetables}</h3>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>⠿ Drag to reorder</span>
      </div>
      <div className="veg-grid">
        {vegetables.map((v, index) => (
          <div
            key={v._id}
            className="veg-card"
            draggable
            onDragStart={(e) => handleDragStart(e, index)}
            onDragOver={(e) => handleDragOver(e, index)}
            onDrop={(e) => handleDrop(e, index)}
            onDragEnd={handleDragEnd}
            onClick={() => onSelect(v)}
            style={{
              position: 'relative',
              opacity: dragIndex === index ? 0.4 : 1,
              border: dragOverIndex === index && dragIndex !== index ? '2px dashed var(--green)' : undefined,
              transform: dragOverIndex === index && dragIndex !== index ? 'scale(1.03)' : undefined,
              transition: 'opacity 0.2s, transform 0.15s, border 0.15s',
              cursor: 'grab'
            }}
          >
            {/* Drag handle */}
            <div
              style={{ position: 'absolute', top: '10px', left: '10px', color: 'var(--gray-400)', fontSize: '1.1rem', cursor: 'grab', zIndex: 2 }}
              title="Drag to reorder"
              onClick={e => e.stopPropagation()}
            >⠿</div>

            <div className="card-actions-top" style={{ position: 'absolute', top: '10px', right: '10px', display: 'flex', gap: '5px', zIndex: 2 }}>
              <button
                onClick={(e) => { e.stopPropagation(); onEditVeg(v); }}
                className="action-btn"
                title="Edit Vegetable"
                style={{ background: 'var(--gray-100)', border: 'none', borderRadius: '4px', padding: '4px 8px', cursor: 'pointer' }}
              >
                ✏️
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); onDeleteVeg(v._id); }}
                className="action-btn"
                title="Delete Vegetable"
                style={{ background: 'var(--gray-100)', border: 'none', borderRadius: '4px', padding: '4px 8px', cursor: 'pointer' }}
              >
                🗑️
              </button>
            </div>
            <span className="veg-emoji">{v.icon}</span>
            <h4>{v.name}</h4>
            <p>{t.unit}: {v.unitName}</p>
            <button className="btn btn-green">{t.viewCrops}</button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ===== CROPS VIEW ===== */
function CropsView({ veg, crops, userId, onBack, onSelect, onAdd, onDelete, onToggleStatus, onReorderCrop, t }) {
  const [dragIndex, setDragIndex] = useState(null);
  const [dragOverIndex, setDragOverIndex] = useState(null);
  const [sortOrder, setSortOrder] = useState('desc'); // 'asc' | 'desc'

  const handleDragStart = (e, index) => { setDragIndex(index); e.dataTransfer.effectAllowed = 'move'; };
  const handleDragOver = (e, index) => { e.preventDefault(); setDragOverIndex(index); };
  const handleDrop = (e, targetIndex) => {
    e.preventDefault();
    if (dragIndex === null || dragIndex === targetIndex) { setDragIndex(null); setDragOverIndex(null); return; }
    const newList = [...sortedCrops];
    const [moved] = newList.splice(dragIndex, 1);
    newList.splice(targetIndex, 0, moved);
    onReorderCrop(newList);
    setDragIndex(null); setDragOverIndex(null);
  };
  const handleDragEnd = () => { setDragIndex(null); setDragOverIndex(null); };

  const sortedCrops = [...crops].sort((a, b) => {
    const da = new Date(a.plantedDate || a.createdAt);
    const db = new Date(b.plantedDate || b.createdAt);
    return sortOrder === 'asc' ? da - db : db - da;
  });

  return (
    <div className="fade-in">
      <div className="detail-top">
        <div className="detail-left">
          <button className="back-btn" onClick={onBack}>{t.back}</button>
          <span className="detail-icon">{veg?.icon}</span>
          <h2>{veg?.name} — {t.crops}</h2>
        </div>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <button
            className="btn btn-outline"
            style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}
            onClick={() => setSortOrder(s => s === 'asc' ? 'desc' : 'asc')}
            title="Sort by date"
          >
            {sortOrder === 'asc' ? '↑ Date' : '↓ Date'}
          </button>
          <button className="btn btn-green" onClick={onAdd}>+ {t.newCrop}</button>
        </div>
      </div>

      {crops.length === 0 ? (
        <div className="empty-card">
          <p>{t.noCropsYetFor} {veg?.name}.</p>
          <p>{t.clickNewCropToStartTracking}</p>
        </div>
      ) : (
        <>
          <div style={{ textAlign: 'right', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>⠿ Drag to reorder</span>
          </div>
          <div className="crops-grid">
            {sortedCrops.map((crop, index) => (
              <div
                key={crop._id}
                className="crop-card"
                draggable
                onDragStart={(e) => handleDragStart(e, index)}
                onDragOver={(e) => handleDragOver(e, index)}
                onDrop={(e) => handleDrop(e, index)}
                onDragEnd={handleDragEnd}
                onClick={() => onSelect(crop)}
                style={{
                  opacity: dragIndex === index ? 0.4 : 1,
                  border: dragOverIndex === index && dragIndex !== index ? '2px dashed var(--green)' : undefined,
                  transform: dragOverIndex === index && dragIndex !== index ? 'scale(1.02)' : undefined,
                  transition: 'opacity 0.2s, transform 0.15s, border 0.15s',
                  cursor: 'grab'
                }}
              >
                <div style={{ position: 'absolute', top: '8px', left: '10px', color: 'var(--gray-400)', fontSize: '1rem', cursor: 'grab' }} onClick={e => e.stopPropagation()}>⠿</div>
                <div className="crop-card-top" style={{ paddingLeft: '20px' }}>
                  <span className="crop-status-dot" style={{ background: crop.status === 'active' ? 'var(--green-light)' : 'var(--gray-400)' }}></span>
                  <span className="crop-status-text">{crop.status === 'active' ? t.active : t.completed}</span>
                </div>
                <h4>{crop.name}</h4>
                <p className="crop-date">{t.planted}: {crop.plantedDate ? format(new Date(crop.plantedDate), 'dd-MM-yyyy') : 'N/A'}</p>
                <p className="crop-date">{t.created}: {format(new Date(crop.createdAt), 'dd-MM-yyyy')}</p>
                <div className="crop-card-actions">
                  <button className="btn btn-green btn-sm">{t.openDiary}</button>
                  <button className="delete-btn" onClick={(e) => { e.stopPropagation(); onDelete(crop._id); }}>🗑️</button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/* ===== DETAIL (DIARY ENTRIES) ===== */
function Detail({ vegetable, crop, records, expenses, onBack, onAdd, onAddIncome, onAddExpense, onEdit, onEditExpense, onDelete, onDeleteExpense, onToggleStatus, t }) {
  const [showExpenses, setShowExpenses] = useState(false);
  const [sortOrder, setSortOrder] = useState('desc');
  const isCompleted = crop.status === 'completed';

  const sortedRecords = [...records].sort((a, b) => {
    const da = new Date(a.date), db = new Date(b.date);
    return sortOrder === 'asc' ? da - db : db - da;
  });

  let cumulative = 0;
  const totalIncome = records.filter(r => r.rate > 0).reduce((s, r) => s + r.total, 0);
  const totalExpense = expenses.reduce((s, e) => s + (Number(e.amount) || 0), 0);

  return (
    <div className="fade-in">
      <div className="detail-top">
        <div className="detail-left">
          <button className="back-btn" onClick={onBack}>{t.back}</button>
          <span className="detail-icon">{vegetable?.icon}</span>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <h2>{crop.name}</h2>
              {isCompleted && <span className="badge badge-pending" style={{ background: 'var(--gray-200)', color: 'var(--gray-600)' }}>{t.completed}</span>}
            </div>
            <p style={{ color: 'var(--gray-400)', fontSize: '0.85rem' }}>{vegetable?.name} {t.diary} ({t.planted}: {crop.plantedDate ? format(new Date(crop.plantedDate), 'dd MMM yyyy') : 'N/A'})</p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button
            className="btn btn-outline"
            style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}
            onClick={() => setSortOrder(s => s === 'asc' ? 'desc' : 'asc')}
            title="Sort by date"
          >
            {sortOrder === 'asc' ? '↑ Date' : '↓ Date'}
          </button>
          <button
            className={`btn ${showExpenses ? 'btn-green' : 'btn-outline'}`}
            onClick={() => setShowExpenses(!showExpenses)}
          >
            {showExpenses ? t.hideExpenses : t.showExpenses}
          </button>
          <button
            className="btn btn-outline"
            onClick={() => onToggleStatus(isCompleted ? 'active' : 'completed')}
          >
            {isCompleted ? t.reopenCrop : t.closeCrop}
          </button>
          {!isCompleted && (
            <>
              <button className="btn btn-outline" onClick={onAddExpense}>+ {t.expense}</button>
              <button className="btn btn-outline" onClick={onAddIncome}>+ {t.localSale}</button>
              <button className="btn btn-green" onClick={onAdd}>+ {t.market}</button>
            </>
          )}
        </div>
      </div>

      <div className="stats-row" style={{ marginBottom: '2rem' }}>
        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div>
            <div className="stat-label">{t.income}</div>
            <div className="stat-value" style={{ color: 'var(--green)' }}>₹{totalIncome.toLocaleString('en-IN')}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">💸</div>
          <div>
            <div className="stat-label">{t.expenses}</div>
            <div className="stat-value" style={{ color: '#e53935' }}>₹{totalExpense.toLocaleString('en-IN')}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">✔️</div>
          <div>
            <div className="stat-label">{t.profit}</div>
            <div className="stat-value" style={{ color: 'var(--green-dark)' }}>₹{(totalIncome - totalExpense).toLocaleString('en-IN')}</div>
          </div>
        </div>
      </div>

      <h3 className="section-title">{t.diaryTitle}</h3>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>{t.date}</th>
              <th>{t.type}</th>
              <th>{vegetable?.unitName || 'Units'}</th>
              <th>{t.rateHeader}</th>
              <th>{t.commHeader}</th>
              <th>{t.netTotalLabel}</th>
              <th>{t.statusHeader}</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {sortedRecords.length === 0 ? (
              <tr><td colSpan="8" className="empty-msg">{t.noRecords}</td></tr>
            ) : (
              sortedRecords.flatMap(r => {
                if (r.rate > 0 && r.lots && r.lots[0]) { /* cumulative is handled later to avoid double sum if flatMap executes multiple times, but flatMap evaluates once per r */ }
                // Avoid bug with cumulative by ensuring we only add once per record
                if (r.rate > 0) cumulative += r.total;

                if (r.lots && r.lots.length > 0) {
                  return r.lots.map((lot, idx) => (
                    <tr key={`${r._id}-${idx}`} onClick={() => onEdit(r)} style={{ cursor: 'pointer', borderBottom: idx === r.lots.length - 1 ? '1px solid var(--border-color)' : 'none', background: idx > 0 ? 'rgba(0,0,0,0.02)' : 'inherit' }}>
                      <td data-label={t.date}>{idx === 0 ? <strong>{format(new Date(r.date), 'dd-MM-yyyy')}</strong> : ''}</td>
                      <td data-label={t.type}>
                        {idx === 0 ? (
                          <span className={`badge ${r.type === 'income' ? 'badge-paid' : 'badge-pending'}`}>
                            {r.type === 'income' ? t.local : t.market}
                          </span>
                        ) : ''}
                      </td>
                      <td data-label={vegetable?.unitName || 'Units'} style={{ fontWeight: 'bold' }}>{lot.qty}</td>
                      <td data-label={t.rateHeader}>
                        {r.rate > 0 ? `₹${(lot.isWholesale ? ((Number(lot.rate) || 0) / (Number(lot.qty) || 1)) : (Number(lot.rate) || 0)).toLocaleString('en-IN', { maximumFractionDigits: 2 })}` : '-'}
                      </td>
                      <td data-label={t.commHeader}>
                        {r.rate > 0 ? `₹${(r.boxes > 0 ? ((r.commission || 0) * (Number(lot.qty) || 0) / r.boxes) : 0).toLocaleString('en-IN', { maximumFractionDigits: 2 })}` : '-'}
                      </td>
                      <td data-label={t.netTotalLabel}>
                        {r.rate > 0 ? <strong>₹{(((lot.isWholesale ? (Number(lot.rate) || 0) : ((Number(lot.rate) || 0) * (Number(lot.qty) || 0))) - (r.boxes > 0 ? ((r.commission || 0) * (Number(lot.qty) || 0) / r.boxes) : 0)).toLocaleString('en-IN', { maximumFractionDigits: 2 }))}</strong> : '-'}
                      </td>
                      <td data-label={t.statusHeader}>
                        {idx === 0 ? (
                          <span className={`badge ${r.rate > 0 ? 'badge-paid' : 'badge-pending'}`}>
                            {r.rate > 0 ? t.settled : t.pending}
                          </span>
                        ) : ''}
                      </td>
                      <td style={{ textAlign: 'center' }}>
                        {idx === 0 ? (
                          <button className="delete-btn" title="Delete" onClick={(e) => { e.stopPropagation(); onDelete(r._id); }}>🗑️</button>
                        ) : ''}
                      </td>
                    </tr>
                  ));
                } else {
                  return [
                    <tr key={r._id} onClick={() => onEdit(r)} style={{ cursor: 'pointer' }}>
                      <td data-label={t.date}><strong>{format(new Date(r.date), 'dd-MM-yyyy')}</strong></td>
                      <td data-label={t.type}>
                        <span className={`badge ${r.type === 'income' ? 'badge-paid' : 'badge-pending'}`}>
                          {r.type === 'income' ? t.local : t.market}
                        </span>
                      </td>
                      <td data-label={vegetable?.unitName || 'Units'}>{r.boxes}</td>
                      <td data-label={t.rateHeader}>{r.rate > 0 ? `₹${r.rate.toLocaleString('en-IN', { maximumFractionDigits: 2 })}` : '-'}</td>
                      <td data-label={t.commHeader}>{r.rate > 0 ? `₹${r.commission.toLocaleString('en-IN')}` : '-'}</td>
                      <td data-label={t.netTotalLabel}>{r.rate > 0 ? <strong>₹{r.total.toLocaleString('en-IN')}</strong> : '-'}</td>
                      <td data-label={t.statusHeader}>
                        <span className={`badge ${r.rate > 0 ? 'badge-paid' : 'badge-pending'}`}>
                          {r.rate > 0 ? t.settled : t.pending}
                        </span>
                      </td>
                      <td style={{ textAlign: 'center' }}>
                        <button className="delete-btn" title="Delete" onClick={(e) => { e.stopPropagation(); onDelete(r._id); }}>🗑️</button>
                      </td>
                    </tr>
                  ];
                }
              })
            )}
          </tbody>
        </table>
      </div>

      {showExpenses && (
        <div className="fade-in">
          <h3 className="section-title" style={{ marginTop: '2.5rem' }}>Expense Records</h3>
          <div className="table-wrap" style={{ marginBottom: '2rem' }}>
            <table>
              <thead>
                <tr>
                  <th>{t.date}</th>
                  <th>{t.category}</th>
                  <th>{t.details}</th>
                  <th>{t.amount}</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {expenses.length === 0 ? (
                  <tr><td colSpan="5" className="empty-msg">{t.noExpenses}</td></tr>
                ) : (
                  expenses.map(e => (
                    <tr key={e._id} onClick={() => onEditExpense(e)} style={{ cursor: 'pointer' }}>
                      <td data-label={t.date}><strong>{format(new Date(e.date), 'dd-MM-yyyy')}</strong></td>
                      <td data-label={t.category}><span className="badge badge-pending" style={{ background: 'var(--gray-100)', color: 'var(--gray-700)' }}>{e.category}</span></td>
                      <td data-label={t.details}>{e.details}</td>
                      <td data-label={t.amount}><strong>₹{Number(e.amount).toLocaleString('en-IN')}</strong></td>
                      <td style={{ textAlign: 'center' }}>
                        <button
                          className="delete-btn"
                          title="Delete"
                          onClick={(event) => { event.stopPropagation(); onDeleteExpense(e._id); }}
                        >
                          🗑️
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

/* ===== CROP MODAL ===== */
function CropModal({ veg, onClose, onSubmit, t }) {
  const [form, setForm] = useState({
    name: '',
    plantedDate: format(new Date(), 'yyyy-MM-dd'),
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h3>{t.newCrop} ({veg})</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>{t.cropName}</label>
            <input
              type="text"
              placeholder={t.cropNamePlaceholder}
              required
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              style={{ marginBottom: '1rem' }}
              autoFocus
            />
          </div>
          <div className="form-group">
            <label>{t.plantedDate}</label>
            <input
              type="date"
              required
              value={form.plantedDate}
              onChange={e => setForm({ ...form, plantedDate: e.target.value })}
            />
          </div>
          <div className="modal-actions">
            <button type="button" className="btn btn-outline" onClick={onClose}>{t.cancel}</button>
            <button type="submit" className="btn btn-green">{t.save}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ===== EXPORT MODAL ===== */
function ExportModal({ crops, onClose, onExport, t }) {
  const [form, setForm] = useState({
    exportType: 'farm', // or 'tractor'
    cropId: 'all',
    includeExpenses: true
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onExport(form);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()} style={{ width: '95%', maxWidth: '400px' }}>
        <h3>{t.exportOptions}</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <label>Export Data For</label>
            <select
              value={form.exportType}
              onChange={e => setForm({ ...form, exportType: e.target.value })}
              style={{ padding: '0.8rem', width: '100%', borderRadius: '8px', border: '1px solid var(--border-color)', marginBottom: '1rem' }}
            >
              <option value="farm">{t.farmDetails}</option>
              <option value="tractor">{t.tractor}</option>
            </select>
          </div>

          {form.exportType === 'farm' && (
            <>
              <div className="form-group" style={{ marginBottom: '1rem' }}>
                <label>{t.selectCrop}</label>
                <select
                  value={form.cropId}
                  onChange={e => setForm({ ...form, cropId: e.target.value })}
                  style={{ padding: '0.8rem', width: '100%', borderRadius: '8px', border: '1px solid var(--border-color)' }}
                >
                  <option value="all">{t.allCrops}</option>
                  {crops.map(c => (
                    <option key={c._id} value={c._id}>{c.name} ({format(new Date(c.plantedDate), 'dd-MM-yyyy')})</option>
                  ))}
                </select>
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={form.includeExpenses}
                    onChange={e => setForm({ ...form, includeExpenses: e.target.checked })}
                  />
                  <span>{t.includeExpenses}</span>
                </label>
              </div>
            </>
          )}

          <div className="modal-actions">
            <button type="button" className="btn btn-outline" onClick={onClose}>{t.cancel}</button>
            <button type="submit" className="btn btn-green">{t.exportBtn}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ===== ENTRY MODAL ===== */
function EntryModal({ vegetable, initialData, onClose, onSubmit, t }) {
  const isIncome = initialData?.type === 'income';
  const unitLabel = vegetable?.unitName || 'Units';

  // Initialize lots. If old data exists without lots, convert it to a single lot.
  const initialLots = initialData?.lots || [
    { qty: initialData?.boxes || '', rate: initialData?.rate || '', isWholesale: false }
  ];

  // Calculate initial isBillReceived check
  const isBillRec = initialData?.rate > 0 || isIncome || initialData?.lots?.some(l => l.rate > 0) || false;

  const [form, setForm] = useState({
    date: initialData?.date ? format(new Date(initialData.date), 'yyyy-MM-dd') : format(new Date(), 'yyyy-MM-dd'),
    lots: initialLots,
    commission: initialData?.commission !== undefined ? initialData.commission : '',
    isBillReceived: isBillRec,
    applyCommission: initialData?._id ? (initialData.commission > 0) : false,
    isCommissionWholesale: (initialData?._id && initialData.isCommissionWholesale === undefined) ? true : (initialData?.isCommissionWholesale || false),
    type: initialData?.type || 'market'
  });

  const targetTotal = initialData?.boxes || 0;

  const addLot = () => {
    const currentSum = form.lots.reduce((s, l) => s + (Number(l.qty) || 0), 0);
    const remaining = Math.max(0, targetTotal - currentSum);
    setForm({ ...form, lots: [...form.lots, { qty: remaining || '', rate: '', isWholesale: false }] });
  };

  const updateLot = (index, key, val) => {
    const newLots = [...form.lots];
    newLots[index][key] = val;

    // Auto-fill logic: if we know the target total and update an earlier lot qty, adjust the next lot
    if (key === 'qty' && targetTotal > 0 && newLots.length > 1 && index < newLots.length - 1) {
      const sumOthers = newLots.reduce((s, lot, i) => {
        if (i === index + 1) return s; // skip the one we will auto-fill
        return s + (Number(lot.qty) || 0);
      }, 0);
      const remaining = Math.max(0, targetTotal - sumOthers);
      newLots[index + 1].qty = remaining;
    }

    setForm({ ...form, lots: newLots });
  };

  const removeLot = (index) => {
    const lotToRemove = form.lots[index];
    if (form.lots.length > 1) {
      let newLots = form.lots.filter((_, i) => i !== index);
      // If we remove a lot and still have a target, add its qty back to the previous lot
      if (targetTotal > 0 && index > 0) {
        newLots[index - 1].qty = (Number(newLots[index - 1].qty) || 0) + (Number(lotToRemove.qty) || 0);
      }
      setForm({ ...form, lots: newLots });
    }
  };

  // Calculations
  const totalBoxes = form.lots.reduce((sum, lot) => sum + (Number(lot.qty) || 0), 0);

  const totalGross = form.isBillReceived ? form.lots.reduce((sum, lot) => {
    const qty = Number(lot.qty) || 0;
    const rate = Number(lot.rate) || 0;
    const lotGross = lot.isWholesale ? rate : (qty * rate);
    return sum + lotGross;
  }, 0) : 0;

  // Default commission based on total units if it's a market entry
  const defaultCommRate = Number(vegetable?.commissionPerUnit) || 0;
  const autoCommTotal = (form.applyCommission && form.type === 'market' && !isIncome) ? (totalBoxes * defaultCommRate) : 0;

  let commission = 0;
  if (form.isBillReceived && form.applyCommission) {
    if (form.commission === '') {
      commission = autoCommTotal;
    } else {
      const val = Number(form.commission) || 0;
      commission = form.isCommissionWholesale ? val : (val * totalBoxes);
    }
  }

  const netTotal = totalGross - commission;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      date: form.date,
      boxes: totalBoxes,
      rate: (form.isBillReceived && form.lots && form.lots.length > 0) ? Math.max(...form.lots.map(l => l.isWholesale && Number(l.qty) > 0 ? (Number(l.rate) / Number(l.qty)) : (Number(l.rate) || 0))) : ((form.isBillReceived && totalBoxes > 0) ? (totalGross / totalBoxes) : 0),
      commission,
      isCommissionWholesale: form.isCommissionWholesale,
      total: netTotal,
      type: form.type,
      unitName: unitLabel,
      lots: form.lots.map(l => ({
        qty: Number(l.qty) || 0,
        rate: form.isBillReceived ? (Number(l.rate) || 0) : 0,
        isWholesale: l.isWholesale
      }))
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" style={{ maxWidth: '750px', width: '95%', maxHeight: '90vh', overflowY: 'auto' }} onClick={e => e.stopPropagation()}>
        <h3>{initialData?._id ? t.edit : t.save} {isIncome ? t.localSale : (vegetable?.name + ' ' + t.marketSale)}</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <label>{t.date}</label>
            <input type="date" required value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
          </div>

          <div style={{ display: 'flex', gap: '20px', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={form.isBillReceived}
                onChange={e => {
                  const checked = e.target.checked;
                  setForm({
                    ...form,
                    isBillReceived: checked,
                    applyCommission: checked ? true : false,
                    commission: checked ? (form.commission || defaultCommRate || '') : '',
                    isCommissionWholesale: checked ? false : form.isCommissionWholesale // Default to Per Unit on bill receive
                  });
                }}
              />
              <span>{t.billRec}</span>
            </label>
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={form.applyCommission}
                onChange={e => setForm({ ...form, applyCommission: e.target.checked })}
              />
              <span>{t.applyComm}</span>
            </label>
          </div>

          <div style={{ maxHeight: '300px', overflowY: 'auto', marginBottom: '1rem', paddingRight: '5px' }}>
            {form.lots.map((lot, index) => (
              <div key={index} className="lot-row">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  <div className="form-group">
                    <label>{t.quantity} ({unitLabel})</label>
                    <input
                      type="number"
                      placeholder="e.g. 10"
                      required
                      min="1"
                      value={lot.qty}
                      onChange={e => updateLot(index, 'qty', e.target.value)}
                    />
                  </div>
                  {form.isBillReceived && (
                    <div className="form-group">
                      <label>{lot.isWholesale ? t.totalPrice : `${t.ratePer} ${unitLabel} (₹)`}</label>
                      <input
                        type="number"
                        placeholder={lot.isWholesale ? t.grossAmountPlaceholder : t.pricePerUnitPlaceholder}
                        value={lot.rate}
                        onChange={e => updateLot(index, 'rate', e.target.value)}
                      />
                    </div>
                  )}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
                  {form.isBillReceived && (
                    <label className="checkbox-label" style={{ fontSize: '0.85rem' }}>
                      <input
                        type="checkbox"
                        checked={lot.isWholesale}
                        onChange={e => updateLot(index, 'isWholesale', e.target.checked)}
                      />
                      <span>{t.wholeSale}</span>
                    </label>
                  )}
                  {form.lots.length > 1 && (
                    <button type="button" onClick={() => removeLot(index)} style={{
                      background: 'none', border: 'none', color: '#e53935', cursor: 'pointer', fontSize: '1.2rem', marginLeft: 'auto'
                    }}>🗑️</button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {targetTotal > 0 && (
            <div style={{
              marginBottom: '1rem',
              padding: '0.75rem 1rem',
              borderRadius: '8px',
              fontSize: '0.9rem',
              background: totalBoxes === targetTotal
                ? 'rgba(46, 125, 50, 0.1)'
                : 'rgba(255, 145, 0, 0.1)',
              border: `1px solid ${totalBoxes === targetTotal ? 'rgba(46, 125, 50, 0.2)' : 'rgba(255, 145, 0, 0.2)'}`,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <span>{t.origMarketTotal}: <strong>{targetTotal} {unitLabel}</strong></span>
              <span>{t.currentSum}: <strong style={{
                color: totalBoxes === targetTotal ? 'var(--green)' : '#ff9100',
                fontSize: '1.1rem'
              }}>{totalBoxes}</strong></span>
            </div>
          )}

          <button type="button" className="btn btn-outline" style={{ width: '100%', marginBottom: '1.5rem', borderStyle: 'dashed' }} onClick={addLot}>
            {t.addLot}
          </button>

          {form.applyCommission && (
            <div className="form-group commission-block">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <label style={{ fontWeight: 'bold' }}>{t.commission}</label>
                <label className="checkbox-label" style={{ fontSize: '0.85rem' }}>
                  <input
                    type="checkbox"
                    checked={form.isCommissionWholesale}
                    onChange={e => setForm({ ...form, isCommissionWholesale: e.target.checked })}
                  />
                  <span>{t.fixedTotal}</span>
                </label>
              </div>

              <input
                type="number"
                placeholder={form.isCommissionWholesale ? t.totalCommAmountPlaceholder : t.commPerUnitPlaceholder}
                value={form.commission}
                onChange={e => setForm({ ...form, commission: e.target.value })}
              />

              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '8px' }}>
                {form.isCommissionWholesale
                  ? `₹${Number(form.commission || 0).toLocaleString()} (${t.fixed})`
                  : `${totalBoxes} ${unitLabel} × ₹${form.commission || defaultCommRate} = ₹${autoCommTotal.toLocaleString()}`
                }
              </div>
            </div>
          )}

          <div style={{
            marginTop: '2rem',
            padding: '1.5rem',
            background: 'var(--gray-100)',
            borderRadius: '12px',
            border: '1px solid var(--border-color)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))',
            gap: '15px',
            textAlign: 'center'
          }}>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '5px' }}>{t.totalUnits}</div>
              <div style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>{totalBoxes} {unitLabel}</div>
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '5px' }}>{t.grossTotal}</div>
              <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: 'var(--green-dark)' }}>₹{totalGross.toLocaleString()}</div>
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '5px' }}>{t.netTotal}</div>
              <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--green-dark)', textShadow: '0 0 10px rgba(34, 197, 94, 0.2)' }}>₹{netTotal.toLocaleString()}</div>
            </div>
          </div>

          <div className="modal-actions" style={{ marginTop: '2rem' }}>
            <button type="button" className="btn btn-outline" onClick={onClose}>{t.cancel}</button>
            <button type="submit" className="btn btn-green">{initialData?._id ? t.updateRecord : t.addRecord}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ===== EXPENSE MODAL ===== */
function ExpenseModal({ initialData, onClose, onSubmit, t }) {
  const [form, setForm] = useState({
    date: initialData?.date ? format(new Date(initialData.date), 'yyyy-MM-dd') : format(new Date(), 'yyyy-MM-dd'),
    category: initialData?.category || 'Manure',
    details: initialData?.details || '',
    amount: initialData?.amount || '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h3>{initialData ? t.updateExpense : t.addExpense}</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>{t.date}</label>
            <input type="date" required value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
          </div>

          <div className="form-group" style={{ marginTop: '1rem' }}>
            <label>{t.category}</label>
            <select
              value={form.category}
              onChange={e => setForm({ ...form, category: e.target.value })}
              style={{
                padding: '0.7rem',
                borderRadius: '8px',
                border: '1px solid var(--border-color)',
                width: '100%'
              }}
            >
              <option value="Manure">{t.manure}</option>
              <option value="Labour">{t.labour}</option>
              <option value="Pesticides">{t.pesticides}</option>
              <option value="Transport">{t.transport}</option>
              <option value="Seeds ">{t.seeds}</option>
              <option value="Other">{t.other}</option>
            </select>
          </div>

          <div className="form-group" style={{ marginTop: '1rem' }}>
            <label>{t.details}</label>
            <input
              type="text"
              placeholder="e.g. 5 bags, 2 workers for 1 day..."
              required
              value={form.details}
              onChange={e => setForm({ ...form, details: e.target.value })}
            />
          </div>

          <div className="form-group" style={{ marginTop: '1rem' }}>
            <label>{t.amount}</label>
            <input
              type="number"
              placeholder="e.g. 2500"
              required
              min="0"
              value={form.amount}
              onChange={e => setForm({ ...form, amount: e.target.value })}
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-outline" onClick={onClose}>{t.cancel}</button>
            <button type="submit" className="btn btn-green">{initialData ? t.updateExpense : t.addExpense}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ===== VEGETABLE MODAL ===== */
function VegModal({ initialData, onClose, onSubmit, t }) {
  const [form, setForm] = useState({
    name: initialData?.name || '',
    icon: initialData?.icon || '🥦',
    unitName: initialData?.unitName || 'Box',
    commissionPerUnit: initialData?.commissionPerUnit || ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h3>{initialData ? t.updateVeg : t.addVeg}</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>{t.vegName}</label>
            <input
              type="text"
              placeholder={t.vegNamePlaceholder}
              required
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
            />
          </div>
          <div className="form-row" style={{ marginTop: '1rem' }}>
            <div className="form-group">
              <label>{t.emojiIcon}</label>
              <input
                type="text"
                placeholder="🥦"
                required
                value={form.icon}
                onChange={e => setForm({ ...form, icon: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>{t.unitNameLabel}</label>
              <input
                type="text"
                placeholder={t.unitNamePlaceholder}
                required
                value={form.unitName}
                onChange={e => setForm({ ...form, unitName: e.target.value })}
              />
            </div>
          </div>
          <div className="form-group" style={{ marginTop: '1rem' }}>
            <label>{t.defaultComm}</label>
            <input
              type="number"
              placeholder={t.commPlaceholder}
              value={form.commissionPerUnit}
              onChange={e => setForm({ ...form, commissionPerUnit: e.target.value })}
            />
          </div>
          <div className="modal-actions">
            <button type="button" className="btn btn-outline" onClick={onClose}>{t.cancel}</button>
            <button type="submit" className="btn btn-green">{initialData ? t.updateVeg : t.createVeg}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ===== TRACTOR DASHBOARD ===== */
function TractorDashboard({ owners, farmLocations, onSelect, onAdd, onEdit, onDelete, onManageFarmLocations, onBack, t }) {
  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <h2>{t.tractorOwners}</h2>
          <p>Manage your tractor expenses easily</p>
        </div>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button className="btn btn-outline" onClick={onManageFarmLocations}>🌾 {t.farmDetails} ({farmLocations?.length || 0})</button>
          <button className="btn btn-green" onClick={onAdd}>+ {t.addTractorOwner}</button>
          <div className="date-badge">{format(new Date(), 'dd-MM-yyyy')}</div>
        </div>
      </div>

      {/* List owner cards block-style */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
        {owners.map(o => (
          <div
            key={o._id}
            className="veg-card"
            onClick={() => onSelect(o)}
            style={{ cursor: 'pointer', position: 'relative', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', padding: '1.5rem', textAlign: 'left', width: '100%' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flex: 1 }}>
              <span className="veg-emoji" style={{ fontSize: '3rem', margin: 0 }}>🚜</span>
              <div>
                <h4 style={{ margin: '0 0 0.5rem 0', fontSize: '1.25rem' }}>{o.name}</h4>
                <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
                  {o.ploughTypes?.map(pt => pt.name).join(', ') || t.ploughTypes}
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <button className="btn btn-green" onClick={(e) => { e.stopPropagation(); onSelect(o); }} style={{ padding: '0.6rem 1.5rem' }}>View Details / Show Ploughs</button>
              
              <div style={{ display: 'flex', gap: '5px' }}>
                <button
                  onClick={(e) => { e.stopPropagation(); onEdit(o); }}
                  className="action-btn"
                  title="Edit Owner"
                  style={{ background: 'var(--gray-100)', border: 'none', borderRadius: '4px', padding: '8px 12px', cursor: 'pointer' }}
                >
                  ✏️
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); onDelete(o._id); }}
                  className="action-btn"
                  title="Delete Owner"
                  style={{ background: 'var(--gray-100)', border: 'none', borderRadius: '4px', padding: '8px 12px', cursor: 'pointer' }}
                >
                  🗑️
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ===== TRACTOR DETAIL ===== */
function TractorDetail({
  owner,
  records,
  farmLocations,
  onBack,
  onAddRecord,
  onAddPayment,
  onEditRecord,
  onAddFarmLocation,
  onDeleteRecord,
  onTogglePaid,
  onExport,
  t
}) {
  const [sortOrder, setSortOrder] = useState('desc');
  const [showPayments, setShowPayments] = useState(false);

  const ploughs = records.filter(r => r.type !== 'payment');
  const payments = records.filter(r => r.type === 'payment');

  const sorted = (list) => [...list].sort((a, b) => {
    const da = new Date(a.date);
    const db = new Date(b.date);
    return sortOrder === 'asc' ? da - db : db - da;
  });

  const totalPloughCost = ploughs.reduce((s, r) => s + (Number(r.totalAmount) || 0), 0);
  const totalGivenMoney = payments.reduce((s, r) => s + (Number(r.totalAmount) || 0), 0);
  const balanceDue = totalPloughCost - totalGivenMoney;
  
  const totalHrs = ploughs.reduce((s, r) => s + (Number(r.timeInHrs) || 0), 0);

  const fmtHrs = (h) => {
    const totalMins = Math.round(h * 60);
    const hrs = Math.floor(totalMins / 60);
    const mins = totalMins % 60;
    return ((hrs > 0 ? hrs + 'h ' : '') + (mins > 0 ? mins + 'm' : '')).trim() || '0m';
  };

  const RecordRow = ({ r }) => (
    <tr onClick={() => onEditRecord(r)} style={{ cursor: 'pointer' }} className="clickable-row">
      <td data-label={t.date}><strong>{format(new Date(r.date), 'dd-MM-yyyy')}</strong></td>
      <td data-label={t.farmLocation}>
        <span
          className="badge badge-pending"
          style={{ background: 'var(--gray-100)', color: 'var(--gray-700)' }}
        >
          {r.farmLocation || '-'}
        </span>
      </td>
      <td data-label={t.ploughName}>
        <span className="badge badge-pending">{r.ploughName}</span>
      </td>
      <td data-label={t.timeInHrs}>{fmtHrs(r.timeInHrs || 0)}</td>
      <td data-label={t.ploughRate}>{r.ratePerHour ? `₹${r.ratePerHour}` : '-'}</td>
      <td data-label={t.betta}>{r.betta ? `₹${r.betta}` : '-'}</td>
      <td data-label={t.amount}>
        <strong>₹{r.totalAmount?.toLocaleString('en-IN')}</strong>
      </td>
      <td
        className="actions-cell"
        style={{
          textAlign: 'center',
          display: 'flex',
          gap: '4px',
          justifyContent: 'center'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="delete-btn" onClick={(e) => { e.stopPropagation(); onDeleteRecord(r._id); }}>🗑️</button>
      </td>
    </tr>
  );

  return (
    <div className="fade-in">
      <div className="detail-top">
        <div className="detail-left">
          <button className="back-btn" onClick={onBack}>{t.back}</button>
          <span className="detail-icon">🚜</span>
          <div>
            <h2>{owner?.name}</h2>
            <p style={{ color: 'var(--gray-400)', fontSize: '0.85rem' }}>
              {t.tractorOwnerDetails}
            </p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button
            className="btn btn-outline"
            style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}
            onClick={() => setSortOrder(s => (s === 'asc' ? 'desc' : 'asc'))}
          >
            {sortOrder === 'asc' ? '↑ Date' : '↓ Date'}
          </button>
          <button
            className={`btn ${showPayments ? 'btn-green' : 'btn-outline'}`}
            onClick={() => setShowPayments(!showPayments)}
          >
            {showPayments ? 'Hide Given Money' : 'Show Given Money'}
          </button>
          <button className="btn btn-outline" onClick={onExport}>📥 {t.export}</button>
          <button className="btn btn-outline" onClick={onAddFarmLocation}>🌾 {t.addFarmLocation}</button>
          <button className="btn btn-outline" onClick={onAddPayment} style={{ color: 'var(--green-dark)', borderColor: 'var(--green-dark)' }}>💸 Given Money</button>
          <button className="btn btn-green" onClick={onAddRecord}>+ {t.addPloughRecord}</button>
        </div>
      </div>

      <div className="stats-row" style={{ marginBottom: '2rem' }}>
        <div className="stat-card">
          <div className="stat-icon">⏱️</div>
          <div>
            <div className="stat-label">Total Time</div>
            <div className="stat-value">{fmtHrs(totalHrs)}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div>
            <div className="stat-label">Total Ploughs Cost</div>
            <div className="stat-value" style={{ color: 'var(--green)' }}>
              ₹{totalPloughCost.toLocaleString('en-IN')}
            </div>
          </div>
        </div>
      </div>

      <h3 className="section-title">🚜 Plough Records ({ploughs.length})</h3>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>{t.date}</th>
              <th>{t.farmLocation}</th>
              <th>{t.ploughName}</th>
              <th>{t.timeInHrs}</th>
              <th>{t.ploughRate}</th>
              <th>{t.betta}</th>
              <th>{t.amount}</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {ploughs.length === 0 ? (
              <tr>
                <td colSpan="8" className="empty-msg">No plough records yet!</td>
              </tr>
            ) : (
              sorted(ploughs).map(r => <RecordRow key={r._id} r={r} />)
            )}
          </tbody>
        </table>
      </div>

      {showPayments && (
        <div className="fade-in">
          <h3 className="section-title" style={{ marginTop: '2.5rem' }}>💸 Given Money Records</h3>
          <div className="table-wrap" style={{ marginBottom: '2rem' }}>
            <table>
              <thead>
                <tr>
                  <th>{t.date}</th>
                  <th>Details</th>
                  <th>{t.amount}</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {payments.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="empty-msg">No money given yet.</td>
                  </tr>
                ) : (
                  sorted(payments).map(r => (
                    <tr 
                      key={r._id} 
                      onClick={() => onEditRecord(r)} 
                      style={{ cursor: 'pointer' }} 
                      className="clickable-row"
                    >
                      <td data-label={t.date}><strong>{format(new Date(r.date), 'dd-MM-yyyy')}</strong></td>
                      <td data-label="Details"><span className="badge badge-paid">Money Given</span> {r.details}</td>
                      <td data-label={t.amount} style={{ color: 'var(--green-dark)' }}>
                        <strong>₹{Number(r.totalAmount || 0).toLocaleString('en-IN')}</strong>
                      </td>
                      <td style={{ textAlign: 'center' }} onClick={(e) => e.stopPropagation()}>
                         <button className="delete-btn" onClick={(e) => { e.stopPropagation(); onDeleteRecord(r._id); }}>🗑️</button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

/* ===== TRACTOR OWNER MODAL ===== */
function TractorOwnerModal({ initialData, onClose, onSubmit, t }) {
  const [form, setForm] = useState({
    name: initialData?.name || '',
    ploughTypes: initialData?.ploughTypes || [{ name: 'Rotavator', rate: '', icon: '🚜' }]
  });

  const updatePlough = (index, key, val) => {
    const newTypes = [...form.ploughTypes];
    newTypes[index][key] = val;
    setForm({ ...form, ploughTypes: newTypes });
  };
  const addPlough = () => setForm({ ...form, ploughTypes: [...form.ploughTypes, { name: '', rate: '', icon: '🚜' }] });
  const removePlough = (index) => setForm({ ...form, ploughTypes: form.ploughTypes.filter((_, i) => i !== index) });

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" style={{ width: '95%', maxWidth: '1200px', maxHeight: '90vh', overflowY: 'auto' }} onClick={e => e.stopPropagation()}>
        <h3>{initialData ? 'Update Tractor Owner' : t.addTractorOwner}</h3>
        <form onSubmit={(e) => { e.preventDefault(); onSubmit(form); }}>
          <div className="form-group" style={{ marginBottom: '1.5rem' }}>
            <label>{t.ownerName}</label>
            <input type="text" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          </div>

          <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>{t.ploughTypes}</label>
          <div style={{ marginTop: '0.5rem', marginBottom: '1rem' }}>
            {form.ploughTypes.map((pt, i) => (
              <div key={i} className="form-row" style={{ alignItems: 'flex-end', background: 'var(--gray-50)', padding: '10px', borderRadius: '8px', border: '1px solid var(--border-color)', marginBottom: '10px' }}>
                <div className="form-group">
                  <label>Name (e.g. Rotavator)</label>
                  <input type="text" required value={pt.name} onChange={e => updatePlough(i, 'name', e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Default Rate</label>
                  <input type="number" placeholder="Optional" value={pt.rate} onChange={e => updatePlough(i, 'rate', e.target.value)} />
                </div>
                {form.ploughTypes.length > 1 && (
                  <button type="button" onClick={() => removePlough(i)} className="delete-btn" style={{ padding: '0.7rem' }}>🗑️</button>
                )}
              </div>
            ))}
            <button type="button" className="btn btn-outline" style={{ width: '100%', borderStyle: 'dashed' }} onClick={addPlough}>+ {t.addPloughType}</button>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-outline" onClick={onClose}>{t.cancel}</button>
            <button type="submit" className="btn btn-green">{t.save}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ===== TRACTOR RECORD MODAL ===== */
function TractorRecordModal({ owner, initialData, farmLocations, onClose, onSubmit, t }) {
  // If editing, decode stored timeInHrs (decimal) back to hours + minutes
  const initHours = initialData?.timeInHrs != null ? Math.floor(Number(initialData.timeInHrs)) : '';
  const initMins = initialData?.timeInHrs != null ? Math.round((Number(initialData.timeInHrs) % 1) * 60) : '';

  const [form, setForm] = useState({
    date: initialData?.date ? format(new Date(initialData.date), 'yyyy-MM-dd') : format(new Date(), 'yyyy-MM-dd'),
    farmLocation: initialData?.farmLocation || '',
    ploughName: initialData?.ploughName || owner?.ploughTypes?.[0]?.name || '',
    hours: initHours,
    minutes: initMins,
    ratePerHour: initialData?.ratePerHour ?? (owner?.ploughTypes?.[0]?.rate || ''),
    betta: initialData?.betta || '',
    isLoadType: (initialData?.ploughName || owner?.ploughTypes?.[0]?.name || '').toLowerCase().includes('load'),
    paid: initialData?.paid || false
  });

  const totalHrs = (Number(form.hours) || 0) + (Number(form.minutes) || 0) / 60;
  const computedTotal = totalHrs * (Number(form.ratePerHour) || 0) + (Number(form.betta) || 0);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" style={{ width: '95%', maxWidth: '500px' }} onClick={e => e.stopPropagation()}>
        <h3>{initialData ? '✏️ Edit Plough Record' : t.addPloughRecord}</h3>
        <form onSubmit={(e) => { e.preventDefault(); onSubmit(form); }}>
          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <label>{t.date}</label>
            <input type="date" required value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
          </div>

          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <label>{t.farmLocation}</label>
            <input
              type="text"
              list="farmLocationOptions"
              placeholder="e.g. North Field"
              value={form.farmLocation}
              onChange={e => setForm({ ...form, farmLocation: e.target.value })}
            />
            <datalist id="farmLocationOptions">
              {farmLocations?.map(loc => (
                <option key={loc._id} value={loc.name} />
              ))}
            </datalist>
          </div>

          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <label>{t.ploughTypes}</label>
            <select
              value={form.ploughName}
              onChange={e => {
                const ptName = e.target.value;
                const pt = owner.ploughTypes.find(p => p.name === ptName);
                const isLoadType = ptName.toLowerCase().includes('load');
                setForm({ ...form, ploughName: ptName, ratePerHour: pt?.rate || '', isLoadType });
              }}
              style={{ padding: '0.8rem', width: '100%', borderRadius: '8px', border: '1px solid var(--border-color)' }}
            >
              <option value="" disabled>Select Type</option>
              {owner?.ploughTypes?.map(pt => (
                <option key={pt.name} value={pt.name}>{pt.name}</option>
              ))}
            </select>
          </div>

          {/* Hours & Minutes - two separate precise integer inputs */}
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.4rem' }}>
              {form.isLoadType ? 'Loads' : t.timeInHrs}
            </label>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <div style={{ flex: 1 }}>
                <input
                  type="number"
                  placeholder="Hrs"
                  min="0"
                  value={form.hours}
                  onChange={e => setForm({ ...form, hours: e.target.value })}
                  style={{ padding: '1rem', fontSize: '1.1rem', textAlign: 'center' }}
                />
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '3px', textAlign: 'center' }}>Hours</div>
              </div>
              <span style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--green-dark)', paddingBottom: '18px' }}>:</span>
              <div style={{ flex: 1 }}>
                <input
                  type="number"
                  placeholder="Min"
                  min="0"
                  max="59"
                  value={form.minutes}
                  onChange={e => setForm({ ...form, minutes: Math.min(59, Number(e.target.value)) })}
                  style={{ padding: '1rem', fontSize: '1.1rem', textAlign: 'center' }}
                />
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '3px', textAlign: 'center' }}>Minutes</div>
              </div>
            </div>
            {(Number(form.hours) > 0 || Number(form.minutes) > 0) && (
              <div style={{
                marginTop: '6px', fontSize: '0.8rem', color: 'var(--green-dark)',
                background: 'var(--green-bg)', borderRadius: '6px',
                padding: '4px 10px', display: 'inline-block', fontWeight: 600
              }}>
                ⏱ {Number(form.hours) > 0 ? `${form.hours} hr${form.hours > 1 ? 's' : ''}` : ''}
                {Number(form.hours) > 0 && Number(form.minutes) > 0 ? ' ' : ''}
                {Number(form.minutes) > 0 ? `${form.minutes} min` : ''}
              </div>
            )}
          </div>

          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <label>{form.isLoadType ? 'Rate/Load (Optional)' : `${t.ploughRate} (Optional)`}</label>
            <input type="number" placeholder="Optional" value={form.ratePerHour} onChange={e => setForm({ ...form, ratePerHour: e.target.value })} />
          </div>

          <div className="form-group" style={{ marginTop: '1rem' }}>
            <label>{t.betta}</label>
            <input type="number" placeholder="Optional" value={form.betta} onChange={e => setForm({ ...form, betta: e.target.value })} />
          </div>
          <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'var(--green-bg)', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>TOTAL</span>
            <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--green-dark)' }}>
              ₹{computedTotal.toLocaleString('en-IN')}
            </span>
          </div>

          <div className="modal-actions" style={{ marginTop: '1.5rem' }}>
            <button type="button" className="btn btn-outline" onClick={onClose}>{t.cancel}</button>
            <button type="submit" className="btn btn-green">{initialData ? t.save : t.save}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ===== FARM LOCATION MODAL ===== */
function FarmLocationModal({ farmLocations, onClose, onAdd, onUpdate, onDelete, t }) {
  const [newName, setNewName] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newName.trim()) return;
    onAdd(newName.trim());
    setNewName('');
  };

  const startEdit = (loc) => {
    setEditingId(loc._id);
    setEditingName(loc.name);
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    if (!editingName.trim()) return;
    onUpdate(editingId, editingName.trim());
    setEditingId(null);
    setEditingName('');
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" style={{ width: '95%', maxWidth: '480px' }} onClick={e => e.stopPropagation()}>
        <h3>🌾 {t.farmDetails}</h3>

        <form onSubmit={handleAdd} style={{ display: 'flex', gap: '8px', marginBottom: '1.5rem' }}>
          <input
            type="text"
            placeholder="e.g. North Field, Patta Land..."
            required
            value={newName}
            onChange={e => setNewName(e.target.value)}
            style={{ flex: 1 }}
          />
          <button type="submit" className="btn btn-green">+ {t.save}</button>
        </form>

        <div style={{ maxHeight: '340px', overflowY: 'auto' }}>
          {farmLocations.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', textAlign: 'center', padding: '1rem 0' }}>
              No farm locations added yet.
            </p>
          ) : (
            farmLocations.map(loc => (
              <div
                key={loc._id}
                style={{
                  borderRadius: '8px',
                  border: '1px solid var(--border-color)',
                  marginBottom: '8px',
                  background: 'var(--gray-50)',
                  overflow: 'hidden'
                }}
              >
                {editingId === loc._id ? (
                  <form onSubmit={handleUpdate} style={{ display: 'flex', padding: '6px 8px', gap: '6px' }}>
                    <input
                      type="text"
                      value={editingName}
                      onChange={e => setEditingName(e.target.value)}
                      style={{ flex: 1, padding: '0.4rem 0.6rem', borderRadius: '6px', border: '1px solid var(--green)', fontSize: '0.9rem' }}
                      autoFocus
                    />
                    <button type="submit" className="btn btn-green" style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }}>✓</button>
                    <button type="button" className="btn btn-outline" style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }} onClick={() => setEditingId(null)}>✕</button>
                  </form>
                ) : (
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.6rem 0.8rem' }}>
                    <span style={{ fontWeight: 500 }}>🌾 {loc.name}</span>
                    <div style={{ display: 'flex', gap: '4px' }}>
                      <button
                        style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem', opacity: 0.6 }}
                        title="Edit"
                        onClick={() => startEdit(loc)}
                      >✏️</button>
                      <button
                        className="delete-btn"
                        onClick={() => onDelete(loc._id)}
                        title="Delete"
                      >🗑️</button>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        <div className="modal-actions" style={{ marginTop: '1.5rem' }}>
          <button type="button" className="btn btn-outline" onClick={onClose}>{t.cancel}</button>
        </div>
      </div>
    </div>
  );
}

/* ===== TRACTOR PAYMENT MODAL ===== */
function TractorPaymentModal({ initialData, onClose, onSubmit, t }) {
  const [form, setForm] = useState({
    date: initialData?.date ? format(new Date(initialData.date), 'yyyy-MM-dd') : format(new Date(), 'yyyy-MM-dd'),
    amount: initialData?.totalAmount || '',
    details: initialData?.details || ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...form, type: 'payment', paid: false }); // Unpaid so it shows in the pending records
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" style={{ width: '95%', maxWidth: '400px' }} onClick={e => e.stopPropagation()}>
        <h3>💸 Given Money</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <label>{t.date}</label>
            <input type="date" required value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
          </div>

          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <label>Amount Given (₹)</label>
            <input
              type="number"
              placeholder="e.g. 5000"
              required
              min="0"
              value={form.amount}
              onChange={e => setForm({ ...form, amount: e.target.value })}
            />
          </div>

          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <label>{t.details} (Optional)</label>
            <input
              type="text"
              placeholder="e.g. Advance via Google Pay"
              value={form.details}
              onChange={e => setForm({ ...form, details: e.target.value })}
            />
          </div>

          <div className="modal-actions" style={{ marginTop: '1.5rem' }}>
            <button type="button" className="btn btn-outline" onClick={onClose}>{t.cancel}</button>
            <button type="submit" className="btn btn-green">{t.save}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
