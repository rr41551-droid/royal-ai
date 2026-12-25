const express=require('express');
const path=require('path');
const app=express();
app.use(express.json({limit:'20kb'}));
app.use(express.static(path.join(__dirname,'public')));
app.get('/api/status',(req,res)=>res.json({aiConfigured:Boolean(process.env.AI_API_URL&&process.env.AI_API_KEY)}));
app.post('/api/chat',async(req,res)=>{
  const message=String(req.body?.message||'').trim();
  if(!message||message.length>4000)return res.status(400).json({error:'कृपया 1 से 4000 अक्षरों के बीच सवाल लिखें।'});
  const {AI_API_URL,AI_API_KEY,AI_MODEL}=process.env;
  if(!AI_API_URL||!AI_API_KEY)return res.status(503).json({error:'असली AI मॉडल अभी सेट नहीं है। सर्वर एडमिन को सुरक्षित Environment Secrets में AI_API_URL, AI_API_KEY और AI_MODEL सेट करने होंगे।'});
  try{
    const upstream=await fetch(AI_API_URL,{method:'POST',headers:{'Content-Type':'application/json','Authorization':`Bearer ${AI_API_KEY}`},body:JSON.stringify({model:AI_MODEL||'default',messages:[{role:'system',content:'तुम ROYAL AI हो। उपयोगकर्ता को स्पष्ट, सुरक्षित और मुख्यतः हिंदी में उत्तर दो।'},{role:'user',content:message}]})});
    const data=await upstream.json();
    if(!upstream.ok)return res.status(502).json({error:'AI सेवा ने अनुरोध स्वीकार नहीं किया। सर्वर सेटिंग जाँचें।'});
    const reply=data.choices?.[0]?.message?.content||data.output_text||'AI से खाली जवाब मिला।';
    res.json({reply});
  }catch(e){res.status(502).json({error:'AI सेवा से संपर्क नहीं हो पाया।'});}
});
const port=process.env.PORT||3000;
app.listen(port,'0.0.0.0',()=>console.log(`ROYAL AI running on ${port}`));
