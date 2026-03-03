export type Language = 'en' | 'ta' | 'ml' | 'te' | 'kn';

export const languageNames: Record<Language, string> = {
  en: 'English',
  ta: 'தமிழ்',
  ml: 'മലയാളം',
  te: 'తెలుగు',
  kn: 'ಕನ್ನಡ',
};

type TranslationKeys = {
  // Common
  appName: string;
  dashboard: string;
  settings: string;
  logout: string;
  login: string;
  register: string;
  save: string;
  cancel: string;
  loading: string;
  welcome: string;

  // Auth
  email: string;
  password: string;
  fullName: string;
  confirmPassword: string;
  noAccount: string;
  haveAccount: string;
  loginTitle: string;
  registerTitle: string;
  loginSubtitle: string;
  registerSubtitle: string;

  // Dashboard
  weatherOverview: string;
  cropAdvisory: string;
  irrigationAdvice: string;
  fertilizerAdvice: string;
  location: string;
  cropType: string;
  soilType: string;
  getRecommendations: string;
  temperature: string;
  humidity: string;
  windSpeed: string;
  rainfall: string;
  selectCrop: string;
  selectSoil: string;
  enterLocation: string;
  noDataYet: string;
  advisoryResults: string;

  // Crops
  rice: string;
  wheat: string;
  maize: string;
  sugarcane: string;
  cotton: string;
  groundnut: string;
  tomato: string;
  potato: string;

  // Soils
  clay: string;
  sandy: string;
  loamy: string;
  silt: string;
  redSoil: string;
  blackSoil: string;

  // Settings
  appearance: string;
  languageSetting: string;
  darkMode: string;
  lightMode: string;
  theme: string;
  profileSettings: string;

  // Map
  locationMap: string;
  region: string;
  coordinates: string;

  // Weather Alerts
  weatherAlerts: string;
  alertHeavyRain: string;
  alertHeavyRainMsg: string;
  alertModerateRain: string;
  alertModerateRainMsg: string;
  alertExtremeHeat: string;
  alertExtremeHeatMsg: string;
  alertHighTemp: string;
  alertHighTempMsg: string;
  alertDryWeather: string;
  alertDryWeatherMsg: string;
  alertStrongWind: string;
  alertStrongWindMsg: string;
  alertAllClear: string;
  alertAllClearMsg: string;

  // Land Photo
  landPhotoAnalysis: string;
  uploadLandPhoto: string;
  uploadHint: string;
  changePhoto: string;
  analyzingPhoto: string;
  soilAppearance: string;
  moistureLevel: string;
  suggestedCrops: string;
  farmingTips: string;
};

const translations: Record<Language, TranslationKeys> = {
  en: {
    appName: 'AgriSmart',
    dashboard: 'Dashboard',
    settings: 'Settings',
    logout: 'Logout',
    login: 'Login',
    register: 'Register',
    save: 'Save',
    cancel: 'Cancel',
    loading: 'Loading...',
    welcome: 'Welcome',
    email: 'Email',
    password: 'Password',
    fullName: 'Full Name',
    confirmPassword: 'Confirm Password',
    noAccount: "Don't have an account?",
    haveAccount: 'Already have an account?',
    loginTitle: 'Welcome Back',
    registerTitle: 'Create Account',
    loginSubtitle: 'Sign in to access your farm advisory',
    registerSubtitle: 'Start your precision agriculture journey',
    weatherOverview: 'Weather Overview',
    cropAdvisory: 'Crop Advisory',
    irrigationAdvice: 'Irrigation Advice',
    fertilizerAdvice: 'Fertilizer Advice',
    location: 'Location',
    cropType: 'Crop Type',
    soilType: 'Soil Type',
    getRecommendations: 'Get Recommendations',
    temperature: 'Temperature',
    humidity: 'Humidity',
    windSpeed: 'Wind Speed',
    rainfall: 'Rainfall',
    selectCrop: 'Select Crop',
    selectSoil: 'Select Soil',
    enterLocation: 'Enter city or village name',
    noDataYet: 'Enter your details and click "Get Recommendations" to see advisory.',
    advisoryResults: 'Advisory Results',
    rice: 'Rice',
    wheat: 'Wheat',
    maize: 'Maize',
    sugarcane: 'Sugarcane',
    cotton: 'Cotton',
    groundnut: 'Groundnut',
    tomato: 'Tomato',
    potato: 'Potato',
    clay: 'Clay',
    sandy: 'Sandy',
    loamy: 'Loamy',
    silt: 'Silt',
    redSoil: 'Red Soil',
    blackSoil: 'Black Soil',
    appearance: 'Appearance',
    languageSetting: 'Language',
    darkMode: 'Dark Mode',
    lightMode: 'Light Mode',
    theme: 'Theme',
    profileSettings: 'Profile Settings',
    locationMap: 'Location Map',
    region: 'Region',
    coordinates: 'Coordinates',
    weatherAlerts: 'Weather Alerts',
    alertHeavyRain: 'Heavy Rainfall Warning',
    alertHeavyRainMsg: 'Heavy rain expected. Delay fertilizer application and ensure field drainage.',
    alertModerateRain: 'Moderate Rain Expected',
    alertModerateRainMsg: 'Light to moderate rain. Reduce irrigation and monitor soil moisture.',
    alertExtremeHeat: 'Extreme Heat Alert',
    alertExtremeHeatMsg: 'Temperature exceeds 40°C. Provide shade to crops and increase watering.',
    alertHighTemp: 'High Temperature Warning',
    alertHighTempMsg: 'Temperature above 35°C. Water crops during early morning or late evening.',
    alertDryWeather: 'Dry Weather Alert',
    alertDryWeatherMsg: 'Very low humidity and no rainfall. Increase irrigation frequency.',
    alertStrongWind: 'Strong Wind Warning',
    alertStrongWindMsg: 'High wind speeds detected. Stake tall plants and delay spraying.',
    alertAllClear: 'All Clear',
    alertAllClearMsg: 'No weather alerts. Conditions are favorable for farming operations.',
    landPhotoAnalysis: 'Land Photo Analysis',
    uploadLandPhoto: 'Upload a photo of your land',
    uploadHint: 'Take a picture of your field for soil analysis',
    changePhoto: 'Change',
    analyzingPhoto: 'Analyzing soil...',
    soilAppearance: 'Soil Appearance',
    moistureLevel: 'Moisture Level',
    suggestedCrops: 'Suggested Crops',
    farmingTips: 'Farming Tips',
  },
  ta: {
    appName: 'அக்ரிஸ்மார்ட்',
    dashboard: 'டாஷ்போர்டு',
    settings: 'அமைப்புகள்',
    logout: 'வெளியேறு',
    login: 'உள்நுழை',
    register: 'பதிவு செய்',
    save: 'சேமி',
    cancel: 'ரத்து',
    loading: 'ஏற்றுகிறது...',
    welcome: 'வரவேற்கிறோம்',
    email: 'மின்னஞ்சல்',
    password: 'கடவுச்சொல்',
    fullName: 'முழு பெயர்',
    confirmPassword: 'கடவுச்சொல்லை உறுதிப்படுத்து',
    noAccount: 'கணக்கு இல்லையா?',
    haveAccount: 'ஏற்கனவே கணக்கு உள்ளதா?',
    loginTitle: 'மீண்டும் வரவேற்கிறோம்',
    registerTitle: 'கணக்கை உருவாக்கு',
    loginSubtitle: 'உங்கள் விவசாய ஆலோசனையை அணுகவும்',
    registerSubtitle: 'துல்லிய விவசாயப் பயணத்தைத் தொடங்குங்கள்',
    weatherOverview: 'வானிலை கண்ணோட்டம்',
    cropAdvisory: 'பயிர் ஆலோசனை',
    irrigationAdvice: 'நீர்ப்பாசன ஆலோசனை',
    fertilizerAdvice: 'உர ஆலோசனை',
    location: 'இடம்',
    cropType: 'பயிர் வகை',
    soilType: 'மண் வகை',
    getRecommendations: 'பரிந்துரைகளைப் பெறு',
    temperature: 'வெப்பநிலை',
    humidity: 'ஈரப்பதம்',
    windSpeed: 'காற்று வேகம்',
    rainfall: 'மழை',
    selectCrop: 'பயிரைத் தேர்ந்தெடு',
    selectSoil: 'மண்ணைத் தேர்ந்தெடு',
    enterLocation: 'நகரம் அல்லது கிராமத்தின் பெயரை உள்ளிடவும்',
    noDataYet: 'விவரங்களை உள்ளிட்டு "பரிந்துரைகளைப் பெறு" என்பதைக் கிளிக் செய்யவும்.',
    advisoryResults: 'ஆலோசனை முடிவுகள்',
    rice: 'நெல்',
    wheat: 'கோதுமை',
    maize: 'சோளம்',
    sugarcane: 'கரும்பு',
    cotton: 'பருத்தி',
    groundnut: 'நிலக்கடலை',
    tomato: 'தக்காளி',
    potato: 'உருளைக்கிழங்கு',
    clay: 'களிமண்',
    sandy: 'மணல் மண்',
    loamy: 'வண்டல் மண்',
    silt: 'சல்ட் மண்',
    redSoil: 'சிவப்பு மண்',
    blackSoil: 'கரிசல் மண்',
    appearance: 'தோற்றம்',
    languageSetting: 'மொழி',
    darkMode: 'இருண்ட பயன்முறை',
    lightMode: 'ஒளி பயன்முறை',
    theme: 'தீம்',
    profileSettings: 'சுயவிவர அமைப்புகள்',
    locationMap: 'இட வரைபடம்',
    region: 'பிரதேசம்',
    coordinates: 'ஆய நிலைகள்',
    weatherAlerts: 'வானிலை எச்சரிக்கைகள்',
    alertHeavyRain: 'கனமழை எச்சரிக்கை',
    alertHeavyRainMsg: 'கனமழை எதிர்பார்க்கப்படுகிறது. உர பயன்பாட்டை தாமதப்படுத்தவும்.',
    alertModerateRain: 'மிதமான மழை',
    alertModerateRainMsg: 'லேசான மழை. நீர்ப்பாசனத்தை குறைக்கவும்.',
    alertExtremeHeat: 'கடுமையான வெப்ப எச்சரிக்கை',
    alertExtremeHeatMsg: 'வெப்பநிலை 40°C-ஐ தாண்டியுள்ளது. பயிர்களுக்கு நிழல் அளிக்கவும்.',
    alertHighTemp: 'உயர் வெப்பநிலை எச்சரிக்கை',
    alertHighTempMsg: 'வெப்பநிலை 35°C-க்கு மேல். காலை அல்லது மாலையில் நீர் பாய்ச்சவும்.',
    alertDryWeather: 'வறண்ட வானிலை எச்சரிக்கை',
    alertDryWeatherMsg: 'மிகக் குறைந்த ஈரப்பதம். நீர்ப்பாசன அதிர்வெண்ணை அதிகரிக்கவும்.',
    alertStrongWind: 'பலத்த காற்று எச்சரிக்கை',
    alertStrongWindMsg: 'அதிக காற்று வேகம். உயரமான செடிகளை கட்டிவைக்கவும்.',
    alertAllClear: 'எல்லாம் நல்லது',
    alertAllClearMsg: 'வானிலை எச்சரிக்கைகள் இல்லை. விவசாய நடவடிக்கைகளுக்கு சாதகமானது.',
    landPhotoAnalysis: 'நில புகைப்பட பகுப்பாய்வு',
    uploadLandPhoto: 'உங்கள் நிலத்தின் புகைப்படத்தை பதிவேற்றவும்',
    uploadHint: 'மண் பகுப்பாய்வுக்கு வயல் படம் எடுக்கவும்',
    changePhoto: 'மாற்று',
    analyzingPhoto: 'மண்ணை பகுப்பாய்வு செய்கிறது...',
    soilAppearance: 'மண் தோற்றம்',
    moistureLevel: 'ஈரப்பத அளவு',
    suggestedCrops: 'பரிந்துரைக்கப்படும் பயிர்கள்',
    farmingTips: 'விவசாய குறிப்புகள்',
  },
  ml: {
    appName: 'അഗ്രിസ്മാർട്ട്',
    dashboard: 'ഡാഷ്ബോർഡ്',
    settings: 'ക്രമീകരണങ്ങൾ',
    logout: 'ലോഗൗട്ട്',
    login: 'ലോഗിൻ',
    register: 'രജിസ്റ്റർ',
    save: 'സേവ്',
    cancel: 'റദ്ദാക്കുക',
    loading: 'ലോഡ് ചെയ്യുന്നു...',
    welcome: 'സ്വാഗതം',
    email: 'ഇമെയിൽ',
    password: 'പാസ്‌വേഡ്',
    fullName: 'മുഴുവൻ പേര്',
    confirmPassword: 'പാസ്‌വേഡ് സ്ഥിരീകരിക്കുക',
    noAccount: 'അക്കൗണ്ട് ഇല്ലേ?',
    haveAccount: 'ഇതിനകം ഒരു അക്കൗണ്ട് ഉണ്ടോ?',
    loginTitle: 'തിരിച്ചു വരവേൽക്കുന്നു',
    registerTitle: 'അക്കൗണ്ട് സൃഷ്ടിക്കുക',
    loginSubtitle: 'നിങ്ങളുടെ കൃഷി ഉപദേശം ആക്സസ് ചെയ്യുക',
    registerSubtitle: 'കൃത്യമായ കൃഷി യാത്ര ആരംഭിക്കുക',
    weatherOverview: 'കാലാവസ്ഥ അവലോകനം',
    cropAdvisory: 'വിള ഉപദേശം',
    irrigationAdvice: 'ജലസേചന ഉപദേശം',
    fertilizerAdvice: 'വളം ഉപദേശം',
    location: 'സ്ഥലം',
    cropType: 'വിള തരം',
    soilType: 'മണ്ണ് തരം',
    getRecommendations: 'ശുപാർശകൾ നേടുക',
    temperature: 'താപനില',
    humidity: 'ഈർപ്പം',
    windSpeed: 'കാറ്റിന്റെ വേഗത',
    rainfall: 'മഴ',
    selectCrop: 'വിള തിരഞ്ഞെടുക്കുക',
    selectSoil: 'മണ്ണ് തിരഞ്ഞെടുക്കുക',
    enterLocation: 'നഗരത്തിന്റെ അല്ലെങ്കിൽ ഗ്രാമത്തിന്റെ പേര് നൽകുക',
    noDataYet: 'വിശദാംശങ്ങൾ നൽകി "ശുപാർശകൾ നേടുക" ക്ലിക്ക് ചെയ്യുക.',
    advisoryResults: 'ഉപദേശ ഫലങ്ങൾ',
    rice: 'അരി',
    wheat: 'ഗോതമ്പ്',
    maize: 'ചോളം',
    sugarcane: 'കരിമ്പ്',
    cotton: 'പരുത്തി',
    groundnut: 'നിലക്കടല',
    tomato: 'തക്കാളി',
    potato: 'ഉരുളക്കിഴങ്ങ്',
    clay: 'കളിമണ്ണ്',
    sandy: 'മണൽ മണ്ണ്',
    loamy: 'പശിമ മണ്ണ്',
    silt: 'എക്കൽ മണ്ണ്',
    redSoil: 'ചുവന്ന മണ്ണ്',
    blackSoil: 'കരിമണ്ണ്',
    appearance: 'രൂപഭാവം',
    languageSetting: 'ഭാഷ',
    darkMode: 'ഡാർക്ക് മോഡ്',
    lightMode: 'ലൈറ്റ് മോഡ്',
    theme: 'തീം',
    profileSettings: 'പ്രൊഫൈൽ ക്രമീകരണങ്ങൾ',
    locationMap: 'സ്ഥലം മാപ്പ്',
    region: 'പ്രദേശം',
    coordinates: 'കോർഡിനേറ്റുകൾ',
    weatherAlerts: 'കാലാവസ്ഥ മുന്നറിയിപ്പുകൾ',
    alertHeavyRain: 'കനത്ത മഴ മുന്നറിയിപ്പ്',
    alertHeavyRainMsg: 'കനത്ത മഴ പ്രതീക്ഷിക്കുന്നു. വളം പ്രയോഗം വൈകിപ്പിക്കുക.',
    alertModerateRain: 'മിതമായ മഴ',
    alertModerateRainMsg: 'ചെറിയ മഴ. ജലസേചനം കുറയ്ക്കുക.',
    alertExtremeHeat: 'കഠിനമായ ചൂട് മുന്നറിയിപ്പ്',
    alertExtremeHeatMsg: 'താപനില 40°C കവിഞ്ഞു. വിളകൾക്ക് തണൽ നൽകുക.',
    alertHighTemp: 'ഉയർന്ന താപനില മുന്നറിയിപ്പ്',
    alertHighTempMsg: 'താപനില 35°C-ക്ക് മുകളിൽ. രാവിലെയോ വൈകുന്നേരമോ നനയ്ക്കുക.',
    alertDryWeather: 'വരണ്ട കാലാവസ്ഥ',
    alertDryWeatherMsg: 'വളരെ കുറഞ്ഞ ഈർപ്പം. ജലസേചനം വർദ്ധിപ്പിക്കുക.',
    alertStrongWind: 'ശക്തമായ കാറ്റ് മുന്നറിയിപ്പ്',
    alertStrongWindMsg: 'ഉയർന്ന കാറ്റ്. ഉയരമുള്ള ചെടികൾ താങ്ങിവയ്ക്കുക.',
    alertAllClear: 'എല്ലാം ശരി',
    alertAllClearMsg: 'മുന്നറിയിപ്പുകൾ ഇല്ല. കൃഷി പ്രവർത്തനങ്ങൾക്ക് അനുകൂലം.',
    landPhotoAnalysis: 'ഭൂമി ഫോട്ടോ വിശകലനം',
    uploadLandPhoto: 'നിങ്ങളുടെ ഭൂമിയുടെ ഫോട്ടോ അപ്ലോഡ് ചെയ്യുക',
    uploadHint: 'മണ്ണ് വിശകലനത്തിന് വയലിന്റെ ചിത്രം എടുക്കുക',
    changePhoto: 'മാറ്റുക',
    analyzingPhoto: 'മണ്ണ് വിശകലനം ചെയ്യുന്നു...',
    soilAppearance: 'മണ്ണിന്റെ രൂപം',
    moistureLevel: 'ഈർപ്പ നില',
    suggestedCrops: 'നിർദ്ദേശിച്ച വിളകൾ',
    farmingTips: 'കൃഷി നുറുങ്ങുകൾ',
  },
  te: {
    appName: 'అగ్రిస్మార్ట్',
    dashboard: 'డ్యాష్‌బోర్డ్',
    settings: 'సెట్టింగ్‌లు',
    logout: 'లాగ్ అవుట్',
    login: 'లాగిన్',
    register: 'నమోదు',
    save: 'సేవ్',
    cancel: 'రద్దు',
    loading: 'లోడ్ అవుతోంది...',
    welcome: 'స్వాగతం',
    email: 'ఇమెయిల్',
    password: 'పాస్‌వర్డ్',
    fullName: 'పూర్తి పేరు',
    confirmPassword: 'పాస్‌వర్డ్ నిర్ధారించండి',
    noAccount: 'ఖాతా లేదా?',
    haveAccount: 'ఇప్పటికే ఖాతా ఉందా?',
    loginTitle: 'తిరిగి స్వాగతం',
    registerTitle: 'ఖాతా సృష్టించండి',
    loginSubtitle: 'మీ వ్యవసాయ సలహాను యాక్సెస్ చేయండి',
    registerSubtitle: 'ఖచ్చితమైన వ్యవసాయ ప్రయాణాన్ని ప్రారంభించండి',
    weatherOverview: 'వాతావరణ అవలోకనం',
    cropAdvisory: 'పంట సలహా',
    irrigationAdvice: 'నీటిపారుదల సలహా',
    fertilizerAdvice: 'ఎరువుల సలహా',
    location: 'స్థానం',
    cropType: 'పంట రకం',
    soilType: 'నేల రకం',
    getRecommendations: 'సిఫార్సులు పొందండి',
    temperature: 'ఉష్ణోగ్రత',
    humidity: 'తేమ',
    windSpeed: 'గాలి వేగం',
    rainfall: 'వర్షపాతం',
    selectCrop: 'పంటను ఎంచుకోండి',
    selectSoil: 'నేలను ఎంచుకోండి',
    enterLocation: 'నగరం లేదా గ్రామ పేరు నమోదు చేయండి',
    noDataYet: 'వివరాలను నమోదు చేసి "సిఫార్సులు పొందండి" క్లిక్ చేయండి.',
    advisoryResults: 'సలహా ఫలితాలు',
    rice: 'వరి',
    wheat: 'గోధుమ',
    maize: 'మొక్కజొన్న',
    sugarcane: 'చెరకు',
    cotton: 'పత్తి',
    groundnut: 'వేరుశనగ',
    tomato: 'టమాటా',
    potato: 'ఆలుగడ్డ',
    clay: 'బంక మట్టి',
    sandy: 'ఇసుక నేల',
    loamy: 'గోదుమ నేల',
    silt: 'ఒండ్రు నేల',
    redSoil: 'ఎర్ర నేల',
    blackSoil: 'నల్ల నేల',
    appearance: 'రూపం',
    languageSetting: 'భాష',
    darkMode: 'డార్క్ మోడ్',
    lightMode: 'లైట్ మోడ్',
    theme: 'థీమ్',
    profileSettings: 'ప్రొఫైల్ సెట్టింగ్‌లు',
    locationMap: 'లొకేషన్ మ్యాప్',
    region: 'ప్రాంతం',
    coordinates: 'కోఆర్డినేట్స్',
    weatherAlerts: 'వాతావరణ హెచ్చరికలు',
    alertHeavyRain: 'భారీ వర్షం హెచ్చరిక',
    alertHeavyRainMsg: 'భారీ వర్షం ఆశించబడుతోంది. ఎరువుల వాడకాన్ని ఆలస్యం చేయండి.',
    alertModerateRain: 'మితమైన వర్షం',
    alertModerateRainMsg: 'తేలికపాటి వర్షం. నీటిపారుదలను తగ్గించండి.',
    alertExtremeHeat: 'తీవ్ర ఉష్ణ హెచ్చరిక',
    alertExtremeHeatMsg: 'ఉష్ణోగ్రత 40°C దాటింది. పంటలకు నీడ అందించండి.',
    alertHighTemp: 'అధిక ఉష్ణోగ్రత హెచ్చరిక',
    alertHighTempMsg: 'ఉష్ణోగ్రత 35°C పైన. ఉదయం లేదా సాయంత్రం నీరు పెట్టండి.',
    alertDryWeather: 'పొడి వాతావరణం',
    alertDryWeatherMsg: 'చాలా తక్కువ తేమ. నీటిపారుదల పెంచండి.',
    alertStrongWind: 'బలమైన గాలి హెచ్చరిక',
    alertStrongWindMsg: 'అధిక గాలి వేగం. ఎత్తయిన మొక్కలకు ఆధారం ఇవ్వండి.',
    alertAllClear: 'అంతా బాగుంది',
    alertAllClearMsg: 'హెచ్చరికలు లేవు. వ్యవసాయ కార్యకలాపాలకు అనుకూలం.',
    landPhotoAnalysis: 'భూమి ఫోటో విశ్లేషణ',
    uploadLandPhoto: 'మీ భూమి ఫోటో అప్‌లోడ్ చేయండి',
    uploadHint: 'నేల విశ్లేషణ కోసం పొలం చిత్రం తీయండి',
    changePhoto: 'మార్చు',
    analyzingPhoto: 'నేలను విశ్లేషిస్తోంది...',
    soilAppearance: 'నేల రూపం',
    moistureLevel: 'తేమ స్థాయి',
    suggestedCrops: 'సూచించిన పంటలు',
    farmingTips: 'వ్యవసాయ చిట్కాలు',
  },
  kn: {
    appName: 'ಅಗ್ರಿಸ್ಮಾರ್ಟ್',
    dashboard: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    settings: 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
    logout: 'ಲಾಗ್ ಔಟ್',
    login: 'ಲಾಗಿನ್',
    register: 'ನೋಂದಣಿ',
    save: 'ಉಳಿಸಿ',
    cancel: 'ರದ್ದುಮಾಡಿ',
    loading: 'ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
    welcome: 'ಸ್ವಾಗತ',
    email: 'ಇಮೇಲ್',
    password: 'ಪಾಸ್‌ವರ್ಡ್',
    fullName: 'ಪೂರ್ಣ ಹೆಸರು',
    confirmPassword: 'ಪಾಸ್‌ವರ್ಡ್ ಖಚಿತಪಡಿಸಿ',
    noAccount: 'ಖಾತೆ ಇಲ್ಲವೇ?',
    haveAccount: 'ಈಗಾಗಲೇ ಖಾತೆ ಇದೆಯೇ?',
    loginTitle: 'ಮರಳಿ ಸ್ವಾಗತ',
    registerTitle: 'ಖಾತೆ ರಚಿಸಿ',
    loginSubtitle: 'ನಿಮ್ಮ ಕೃಷಿ ಸಲಹೆಯನ್ನು ಪ್ರವೇಶಿಸಿ',
    registerSubtitle: 'ನಿಖರ ಕೃಷಿ ಪ್ರಯಾಣ ಪ್ರಾರಂಭಿಸಿ',
    weatherOverview: 'ಹವಾಮಾನ ಅವಲೋಕನ',
    cropAdvisory: 'ಬೆಳೆ ಸಲಹೆ',
    irrigationAdvice: 'ನೀರಾವರಿ ಸಲಹೆ',
    fertilizerAdvice: 'ಗೊಬ್ಬರ ಸಲಹೆ',
    location: 'ಸ್ಥಳ',
    cropType: 'ಬೆಳೆ ವಿಧ',
    soilType: 'ಮಣ್ಣಿನ ವಿಧ',
    getRecommendations: 'ಶಿಫಾರಸುಗಳನ್ನು ಪಡೆಯಿರಿ',
    temperature: 'ತಾಪಮಾನ',
    humidity: 'ತೇವಾಂಶ',
    windSpeed: 'ಗಾಳಿ ವೇಗ',
    rainfall: 'ಮಳೆ',
    selectCrop: 'ಬೆಳೆ ಆಯ್ಕೆ ಮಾಡಿ',
    selectSoil: 'ಮಣ್ಣು ಆಯ್ಕೆ ಮಾಡಿ',
    enterLocation: 'ನಗರ ಅಥವಾ ಗ್ರಾಮದ ಹೆಸರು ನಮೂದಿಸಿ',
    noDataYet: 'ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ "ಶಿಫಾರಸುಗಳನ್ನು ಪಡೆಯಿರಿ" ಕ್ಲಿಕ್ ಮಾಡಿ.',
    advisoryResults: 'ಸಲಹೆ ಫಲಿತಾಂಶಗಳು',
    rice: 'ಭತ್ತ',
    wheat: 'ಗೋಧಿ',
    maize: 'ಮೆಕ್ಕೆ ಜೋಳ',
    sugarcane: 'ಕಬ್ಬು',
    cotton: 'ಹತ್ತಿ',
    groundnut: 'ಶೇಂಗಾ',
    tomato: 'ಟೊಮ್ಯಾಟೊ',
    potato: 'ಆಲೂಗಡ್ಡೆ',
    clay: 'ಜೇಡಿಮಣ್ಣು',
    sandy: 'ಮರಳು ಮಣ್ಣು',
    loamy: 'ಗೋಧಿ ಮಣ್ಣು',
    silt: 'ಹೂಳು ಮಣ್ಣು',
    redSoil: 'ಕೆಂಪು ಮಣ್ಣು',
    blackSoil: 'ಕಪ್ಪು ಮಣ್ಣು',
    appearance: 'ನೋಟ',
    languageSetting: 'ಭಾಷೆ',
    darkMode: 'ಡಾರ್ಕ್ ಮೋಡ್',
    lightMode: 'ಲೈಟ್ ಮೋಡ್',
    theme: 'ಥೀಮ್',
    profileSettings: 'ಪ್ರೊಫೈಲ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
    locationMap: 'ಸ್ಥಳ ನಕ್ಷೆ',
    region: 'ಪ್ರದೇಶ',
    coordinates: 'ನಿರ್ದೇಶಾಂಕಗಳು',
    weatherAlerts: 'ಹವಾಮಾನ ಎಚ್ಚರಿಕೆಗಳು',
    alertHeavyRain: 'ಭಾರೀ ಮಳೆ ಎಚ್ಚರಿಕೆ',
    alertHeavyRainMsg: 'ಭಾರೀ ಮಳೆ ನಿರೀಕ್ಷಿಸಲಾಗಿದೆ. ರಸಗೊಬ್ಬರ ಬಳಕೆ ತಡೆಯಿರಿ.',
    alertModerateRain: 'ಮಧ್ಯಮ ಮಳೆ',
    alertModerateRainMsg: 'ಹಗುರ ಮಳೆ. ನೀರಾವರಿ ಕಡಿಮೆ ಮಾಡಿ.',
    alertExtremeHeat: 'ತೀವ್ರ ಶಾಖ ಎಚ್ಚರಿಕೆ',
    alertExtremeHeatMsg: 'ತಾಪಮಾನ 40°C ಮೀರಿದೆ. ಬೆಳೆಗಳಿಗೆ ನೆರಳು ನೀಡಿ.',
    alertHighTemp: 'ಅಧಿಕ ತಾಪಮಾನ ಎಚ್ಚರಿಕೆ',
    alertHighTempMsg: 'ತಾಪಮಾನ 35°C ಮೇಲೆ. ಬೆಳಗ್ಗೆ ಅಥವಾ ಸಂಜೆ ನೀರು ಹಾಕಿ.',
    alertDryWeather: 'ಒಣ ಹವಾಮಾನ',
    alertDryWeatherMsg: 'ಬಹಳ ಕಡಿಮೆ ತೇವಾಂಶ. ನೀರಾವರಿ ಹೆಚ್ಚಿಸಿ.',
    alertStrongWind: 'ಬಲವಾದ ಗಾಳಿ ಎಚ್ಚರಿಕೆ',
    alertStrongWindMsg: 'ಅಧಿಕ ಗಾಳಿ ವೇಗ. ಎತ್ತರದ ಗಿಡಗಳಿಗೆ ಆಧಾರ ನೀಡಿ.',
    alertAllClear: 'ಎಲ್ಲಾ ಸರಿ',
    alertAllClearMsg: 'ಯಾವುದೇ ಎಚ್ಚರಿಕೆಗಳಿಲ್ಲ. ಕೃಷಿ ಚಟುವಟಿಕೆಗಳಿಗೆ ಅನುಕೂಲ.',
    landPhotoAnalysis: 'ಭೂಮಿ ಫೋಟೋ ವಿಶ್ಲೇಷಣೆ',
    uploadLandPhoto: 'ನಿಮ್ಮ ಭೂಮಿಯ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
    uploadHint: 'ಮಣ್ಣು ವಿಶ್ಲೇಷಣೆಗೆ ಹೊಲದ ಚಿತ್ರ ತೆಗೆಯಿರಿ',
    changePhoto: 'ಬದಲಾಯಿಸಿ',
    analyzingPhoto: 'ಮಣ್ಣನ್ನು ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...',
    soilAppearance: 'ಮಣ್ಣಿನ ನೋಟ',
    moistureLevel: 'ತೇವಾಂಶ ಮಟ್ಟ',
    suggestedCrops: 'ಸೂಚಿಸಿದ ಬೆಳೆಗಳು',
    farmingTips: 'ಕೃಷಿ ಸಲಹೆಗಳು',
  },
};

export function t(lang: Language, key: keyof TranslationKeys): string {
  return translations[lang]?.[key] ?? translations.en[key] ?? key;
}
