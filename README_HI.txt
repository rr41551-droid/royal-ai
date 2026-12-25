ROYAL AI Advanced v2

यह Android-friendly PWA + Node.js backend starter है।
फीचर: हिंदी UI, चैट हिस्ट्री (इस ब्राउज़र में), Voice input (यदि ब्राउज़र सपोर्ट करे),
जवाब पढ़कर सुनाना, server-side AI API proxy.

यह अभी पूर्ण/ऑनलाइन AI उत्पाद नहीं है:
- AI_API_URL, AI_API_KEY और AI_MODEL सर्वर के Environment Secrets में सेट करने होंगे।
- API key कभी public HTML, चैट, स्क्रीनशॉट या GitHub में न रखें।
- इंटरनेट सर्च अभी शामिल/कनेक्ट नहीं है; उसके लिए अलग Search API और backend route चाहिए।
- Android APK अभी नहीं बना है; HTTPS पर deploy करके Chrome > menu > Install app से PWA इंस्टॉल हो सकता है।
- Hosting, account या भुगतान की जरूरत पड़े तो अभिभावक की मदद लें और मुफ्त/भुगतान शर्तें पहले जाँचें।

चलाने के लिए Node.js 18+:
npm install
npm start
फिर HTTPS hosting पर deploy करें।
