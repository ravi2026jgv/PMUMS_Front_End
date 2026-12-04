import React, { useEffect, useState } from 'react';
import { Box, Container, Divider, Link, Paper, Stack, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material';
import { PrivacyTipOutlined, EmailOutlined, WhatsApp } from '@mui/icons-material';
import { Link as RouterLink } from 'react-router-dom';

const FONT = 'Poppins, "Noto Sans Devanagari", "Nirmala UI", Arial, sans-serif';
const COLORS = { dark: '#221b43', purple: '#6f5cc2', muted: '#5f6472', border: '#e5e2ef', text: '#25233a' };
const sections = [
  {
    en: 'Scope of this policy', hi: 'नीति का दायरा',
    english: 'This Privacy Policy explains how PMUMS (प्राथमिक शिक्षक संघ), through its Kalyan Kosh website, member portals and PMUMS mobile application, handles personal information in connection with membership, welfare assistance, Sahyog and Jivandan annual membership services. It applies to visitors, registered members and people whose information is supplied for these services.',
    hindi: 'यह गोपनीयता नीति प्राथमिक शिक्षक संघ (PMUMS) के कल्याण कोष की वेबसाइट, सदस्य पोर्टल और PMUMS मोबाइल ऐप पर सदस्यता, कल्याण सहायता, सहयोग तथा जीवनदान वार्षिक सदस्यता से संबंधित व्यक्तिगत जानकारी के उपयोग को स्पष्ट करती है। यह आगंतुकों, पंजीकृत सदस्यों और इन सेवाओं हेतु जानकारी उपलब्ध कराए गए व्यक्तियों पर लागू होती है।',
  },
  {
    en: 'Information we collect', hi: 'हम कौन-सी जानकारी एकत्र करते हैं',
    english: 'Depending on the service used, information may include name, registration/member ID, mobile number, email, password for account authentication, date of birth, gender, marital status, father’s name, address and PIN code; employment and department details including employee ID, institution, service type, joining and retirement dates, state, division, district and block; nominee names and relationships; profile information, support messages and documents submitted for welfare or death cases, including photographs, certificates and beneficiary bank details where relevant. Payment records may include amounts, dates, UTR or transaction references and receipt details.',
    hindi: 'उपयोग की गई सेवा के अनुसार नाम, पंजीयन/सदस्य क्रमांक, मोबाइल नंबर, ईमेल, खाते के प्रमाणीकरण हेतु पासवर्ड, जन्मतिथि, लिंग, वैवाहिक स्थिति, पिता का नाम, पता और पिन कोड; कर्मचारी आईडी, संस्था, सेवा प्रकार, नियुक्ति एवं सेवानिवृत्ति की तिथि, राज्य, संभाग, जिला, ब्लॉक और विभाग की जानकारी; नामिनी के नाम एवं संबंध; प्रोफाइल, सहायता संदेश तथा कल्याण या मृत्यु प्रकरणों हेतु प्रस्तुत फोटो, प्रमाणपत्र और आवश्यक लाभार्थी बैंक विवरण एकत्र किए जा सकते हैं। भुगतान अभिलेखों में राशि, तिथि, UTR या लेनदेन संदर्भ और रसीद विवरण शामिल हो सकते हैं।',
  },
  {
    en: 'How information is used', hi: 'जानकारी का उपयोग',
    english: 'Information is used to create and manage member accounts, verify membership and eligibility, maintain member directories and welfare records, administer Sahyog, Asahyog, Self Donation and Jivandan contributions, process renewal and payment verification, handle assistance requests and death cases, respond to enquiries, communicate service updates, resolve discrepancies and protect the service against misuse. We use aggregate counts and statistics to support organizational reporting and transparency.',
    hindi: 'जानकारी का उपयोग सदस्य खाते बनाने और संचालित करने, सदस्यता एवं पात्रता सत्यापित करने, सदस्य सूची एवं कल्याण अभिलेख रखने, सहयोग, असहयोग, स्वैच्छिक सहयोग और जीवनदान योगदान संचालित करने, नवीनीकरण एवं भुगतान सत्यापन, सहायता अनुरोध तथा मृत्यु प्रकरणों का प्रबंधन, प्रश्नों के उत्तर, सेवा संबंधी सूचनाएं, त्रुटियों का समाधान और दुरुपयोग की रोकथाम के लिए किया जाता है। संगठनात्मक रिपोर्टिंग और पारदर्शिता हेतु कुल संख्याओं एवं आंकड़ों का उपयोग किया जाता है।',
  },
  {
    en: 'Public directories and welfare transparency', hi: 'सार्वजनिक सदस्य सूचियां और पारदर्शिता',
    english: 'Some member and welfare pages are available without signing in. Depending on the page, they may display member IDs, names, departmental and regional information, membership or contribution status, payment dates, membership validity and details needed to facilitate welfare assistance. Certain member searches may use a registered mobile number or member ID. Death-case and assistance pages may display beneficiary or case information needed to facilitate contributions. Information visible on public pages may be viewed or copied by visitors. Contact PMUMS if you believe a published record is inaccurate or exposes information unnecessarily.',
    hindi: 'कुछ सदस्य एवं कल्याण पृष्ठ बिना लॉगिन के उपलब्ध हैं। पृष्ठ के अनुसार सदस्य क्रमांक, नाम, विभागीय एवं क्षेत्रीय विवरण, सदस्यता या सहयोग स्थिति, भुगतान तिथि, सदस्यता अवधि तथा कल्याण सहायता हेतु आवश्यक विवरण प्रदर्शित हो सकते हैं। कुछ सदस्य खोजों में पंजीकृत मोबाइल नंबर या सदस्य क्रमांक उपयोग होता है। मृत्यु प्रकरण तथा सहायता पृष्ठों पर सहयोग के लिए आवश्यक लाभार्थी या प्रकरण विवरण दिखाई दे सकते हैं। सार्वजनिक पृष्ठों की जानकारी आगंतुक देख या प्रतिलिपि कर सकते हैं। गलत या अनावश्यक रूप से प्रकाशित जानकारी हेतु PMUMS से संपर्क करें।',
  },
  {
    en: 'Payments and third-party payment services', hi: 'भुगतान एवं तृतीय-पक्ष भुगतान सेवाएं',
    english: 'Jivandan online payments use Razorpay’s hosted payment page. Payment initiation may share the member’s name, contact details and payment reference or amount with Razorpay as needed to complete the transaction. Payment credentials entered on that hosted page are handled by the payment provider; PMUMS receives transaction identifiers, status and related verification information. Other contribution workflows may record UTR numbers, receipts or bank transfer details for reconciliation. Razorpay’s own privacy policy applies to its processing. Never send card PINs, UPI PINs or OTPs to PMUMS support.',
    hindi: 'जीवनदान ऑनलाइन भुगतान Razorpay के होस्टेड भुगतान पृष्ठ से होते हैं। लेनदेन पूरा करने के लिए आवश्यकतानुसार सदस्य का नाम, संपर्क विवरण, भुगतान संदर्भ या राशि Razorpay को भेजी जा सकती है। उस पृष्ठ पर दर्ज भुगतान संबंधी गोपनीय जानकारी भुगतान प्रदाता द्वारा संभाली जाती है; PMUMS को लेनदेन पहचान, स्थिति एवं सत्यापन संबंधी विवरण प्राप्त होते हैं। अन्य सहयोग प्रक्रियाओं में मिलान हेतु UTR, रसीद या बैंक हस्तांतरण विवरण दर्ज हो सकते हैं। Razorpay की अपनी गोपनीयता नीति उसके द्वारा किए गए डेटा प्रसंस्करण पर लागू होती है। कार्ड PIN, UPI PIN या OTP कभी PMUMS सहायता को न भेजें।',
  },
  {
    en: 'Website storage and mobile permissions', hi: 'वेबसाइट स्टोरेज और मोबाइल अनुमतियां',
    english: 'The website uses browser local storage and session storage for functions such as portal selection, account sessions and payment references. The app uses local device storage for session-related information, preferences and pending payment references. Internet access is required to retrieve online data. The app may request storage or photo-library permissions when saving membership cards or other supported files, depending on the operating system. You can manage permissions in device settings; disabling them may prevent the corresponding feature from working. Opening external payment, WhatsApp or other links is subject to the external service’s privacy practices.',
    hindi: 'वेबसाइट पोर्टल चयन, खाते के सत्र और भुगतान संदर्भ जैसे कार्यों के लिए ब्राउज़र के लोकल एवं सेशन स्टोरेज का उपयोग करती है। ऐप सत्र संबंधी जानकारी, प्राथमिकताओं और लंबित भुगतान संदर्भों के लिए डिवाइस स्टोरेज का उपयोग करता है। ऑनलाइन जानकारी प्राप्त करने हेतु इंटरनेट आवश्यक है। सदस्यता कार्ड या अन्य समर्थित फाइल सहेजने पर ऑपरेटिंग सिस्टम के अनुसार ऐप स्टोरेज या फोटो लाइब्रेरी की अनुमति मांग सकता है। डिवाइस सेटिंग में अनुमतियां नियंत्रित की जा सकती हैं; अनुमति बंद करने पर संबंधित सुविधा प्रभावित हो सकती है। बाहरी भुगतान, WhatsApp या अन्य लिंक पर संबंधित सेवा की गोपनीयता नीति लागू होती है।',
  },
  {
    en: 'Information sharing', hi: 'जानकारी साझा करना',
    english: 'Information may be made available to authorized PMUMS administrators, managers and personnel for membership, welfare and verification activities; technology, hosting and payment service providers as needed to operate the service; and public visitors through the directories described above. Information may also be disclosed where required by applicable law, a valid legal request, or to address fraud or security incidents. Information is not intended for unauthorized commercial use.',
    hindi: 'सदस्यता, कल्याण और सत्यापन हेतु अधिकृत PMUMS प्रशासकों, प्रबंधकों एवं कर्मियों को; सेवा संचालन हेतु आवश्यक तकनीकी, होस्टिंग और भुगतान सेवा प्रदाताओं को; और ऊपर वर्णित सार्वजनिक सूचियों के माध्यम से आगंतुकों को जानकारी उपलब्ध हो सकती है। लागू कानून, वैध कानूनी अनुरोध, धोखाधड़ी या सुरक्षा घटना के समाधान हेतु भी जानकारी साझा की जा सकती है। जानकारी का उद्देश्य अनधिकृत व्यावसायिक उपयोग नहीं है।',
  },
  {
    en: 'Data security', hi: 'डेटा सुरक्षा',
    english: 'PMUMS uses measures such as authenticated account access and role-based access restrictions for protected functions. We aim to protect information against unauthorized access, alteration and misuse. No electronic system can guarantee absolute security. Keep your credentials confidential, sign out on shared devices and report suspected unauthorized access promptly.',
    hindi: 'PMUMS सुरक्षित सुविधाओं के लिए खाते का प्रमाणीकरण और भूमिका आधारित प्रवेश नियंत्रण जैसे उपाय अपनाता है। हमारा प्रयास जानकारी को अनधिकृत प्रवेश, परिवर्तन और दुरुपयोग से बचाना है। कोई भी इलेक्ट्रॉनिक प्रणाली पूर्ण सुरक्षा की गारंटी नहीं दे सकती। अपने खाते की गोपनीय जानकारी सुरक्षित रखें, साझा डिवाइस पर लॉगआउट करें और संदिग्ध अनधिकृत प्रवेश की सूचना शीघ्र दें।',
  },
  {
    en: 'Data retention and account deletion requests', hi: 'डेटा रखने की अवधि और खाता हटाने के अनुरोध',
    english: 'Records may be retained as needed to administer membership and welfare services, maintain contribution and financial records, resolve disputes, prevent misuse and meet applicable legal obligations. You may request access, correction, account deletion or deletion of personal data by emailing Info@pmums.com with the subject “Privacy / Account Deletion Request”, your member ID and registered contact details. PMUMS may verify your identity before processing the request. Records that must be retained for legitimate accounting, welfare, security or legal reasons may be kept as applicable; contact PMUMS for the retention period and status of your request. Do not include passwords or payment credentials in your request.',
    hindi: 'सदस्यता एवं कल्याण सेवाओं के संचालन, सहयोग और वित्तीय अभिलेखों, विवाद समाधान, दुरुपयोग रोकने और लागू कानूनी दायित्वों हेतु आवश्यक जानकारी रखी जा सकती है। जानकारी प्राप्त करने, सुधारने, खाता हटाने या व्यक्तिगत डेटा मिटाने के लिए Info@pmums.com पर “Privacy / Account Deletion Request” विषय के साथ सदस्य क्रमांक और पंजीकृत संपर्क विवरण भेज सकते हैं। अनुरोध पर कार्रवाई से पहले पहचान सत्यापित की जा सकती है। वैध लेखांकन, कल्याण, सुरक्षा या कानूनी कारणों से आवश्यक अभिलेख लागू नियमों के अनुसार रखे जा सकते हैं; अवधि तथा अनुरोध की स्थिति जानने हेतु PMUMS से संपर्क करें। अनुरोध में पासवर्ड या भुगतान की गोपनीय जानकारी न भेजें।',
  },
  {
    en: 'Member responsibilities and children’s information', hi: 'सदस्य की जिम्मेदारी और बच्चों की जानकारी',
    english: 'The service is intended for eligible employees and adult members, not for independent use by children. Information about family members or nominees, which may include minors, should be supplied only by a person authorized to provide it and only where necessary for welfare services. Please provide accurate information and notify PMUMS of changes or unauthorized submissions.',
    hindi: 'यह सेवा पात्र कर्मचारियों और वयस्क सदस्यों के लिए है, बच्चों के स्वतंत्र उपयोग के लिए नहीं। परिवार या नामिनी की जानकारी, जिसमें नाबालिग की जानकारी भी हो सकती है, केवल अधिकृत व्यक्ति द्वारा और कल्याण सेवा हेतु आवश्यक होने पर ही दी जानी चाहिए। सही जानकारी उपलब्ध कराएं और परिवर्तन या अनधिकृत जानकारी प्रस्तुत किए जाने की सूचना PMUMS को दें।',
  },
  {
    en: 'Changes to this policy', hi: 'नीति में परिवर्तन',
    english: 'This policy may be updated when services, data practices or applicable requirements change. The current version will be available on this page. Where necessary, additional notice will be provided through the website or app.',
    hindi: 'सेवाओं, डेटा संबंधी प्रक्रियाओं या लागू आवश्यकताओं में परिवर्तन होने पर यह नीति अपडेट की जा सकती है। वर्तमान संस्करण इस पृष्ठ पर उपलब्ध रहेगा। आवश्यक होने पर वेबसाइट या ऐप के माध्यम से अतिरिक्त सूचना दी जाएगी।',
  },
];

const PrivacyPolicy = () => {
  const [language, setLanguage] = useState('en');
  const hindi = language === 'hi';
  useEffect(() => {
    const previous = document.title;
    document.title = 'Privacy Policy | PMUMS Kalyan Kosh';
    return () => { document.title = previous; };
  }, []);

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', bgcolor: '#f8f6f0', fontFamily: FONT }}>
      <Box component="header" sx={{ background: 'linear-gradient(135deg, #221b43 0%, #30295c 50%, #3b3268 100%)', color: '#fff', borderBottom: '3px solid #6f5cc2' }}>
        <Container maxWidth="md" sx={{ py: { xs: 3, md: 5 } }}>
          <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 3 }}>
            <Box component="img" src="/pmums logo.png" alt="PMUMS" sx={{ width: 52, height: 52, p: 0.5, bgcolor: '#fff', borderRadius: '50%', objectFit: 'contain' }} />
            <Box>
              <Typography sx={{ fontFamily: FONT, color: '#fff', fontWeight: 800 }}>PMUMS | कर्मचारी कल्याण कोष</Typography>
              <Typography variant="body2" sx={{ fontFamily: FONT, color: '#d8d1ff' }}>Website &amp; Mobile Application</Typography>
            </Box>
          </Stack>
          <Stack direction="row" alignItems="center" spacing={1.5}>
            <PrivacyTipOutlined sx={{ fontSize: { xs: 36, md: 48 }, color: '#c8bfff' }} />
            <Typography component="h1" sx={{ fontFamily: FONT, fontSize: { xs: '1.9rem', md: '2.7rem' }, fontWeight: 900, color: '#fff' }}>Privacy Policy</Typography>
          </Stack>
          <Typography sx={{ color: '#e8e4ff', fontFamily: FONT, mt: 1 }}>गोपनीयता नीति — आपकी जानकारी की सुरक्षा और उपयोग</Typography>
          <Typography variant="body2" sx={{ color: '#d8d1ff', fontFamily: FONT, mt: 2 }}>Last updated / अंतिम अपडेट: 5 December 2026</Typography>
        </Container>
      </Box>
      <Container component="main" maxWidth="md" sx={{ flexGrow: 1, py: { xs: 3, md: 5 } }}>
        <Stack direction={{ xs: 'column', sm: 'row' }} alignItems={{ xs: 'flex-start', sm: 'center' }} justifyContent="space-between" spacing={2} sx={{ mb: 2.5 }}>
          <Typography sx={{ fontFamily: FONT, color: COLORS.muted, fontWeight: 600 }}>{hindi ? 'वेबसाइट एवं मोबाइल ऐप के सभी पोर्टल हेतु साझा नीति' : 'One policy for the website, mobile app and all portals'}</Typography>
          <ToggleButtonGroup exclusive size="small" value={language} onChange={(_, next) => { if (next) setLanguage(next); }} aria-label="Policy language" sx={{ bgcolor: '#fff', '& .MuiToggleButton-root': { fontFamily: FONT, fontWeight: 700, px: 2, textTransform: 'none' }, '& .Mui-selected': { color: `${COLORS.dark} !important`, bgcolor: '#eee9ff !important' } }}>
            <ToggleButton value="en" aria-label="English">English</ToggleButton><ToggleButton value="hi" aria-label="Hindi">हिन्दी</ToggleButton>
          </ToggleButtonGroup>
        </Stack>
        <Paper variant="outlined" lang={language} sx={{ bgcolor: '#fff', borderColor: COLORS.border, borderRadius: 3, px: { xs: 2.2, sm: 4 }, py: { xs: 2, sm: 3 }, boxShadow: '0 8px 28px rgba(33,25,63,0.06)' }}>
          {sections.map((section, index) => (
            <Box component="section" key={section.en} sx={{ py: 2 }}>
              <Stack direction="row" alignItems="flex-start" spacing={1.5}>
                <Box sx={{ flexShrink: 0, minWidth: 32, height: 32, display: 'grid', placeItems: 'center', borderRadius: 1.5, bgcolor: '#f0ecfc', color: COLORS.purple, fontWeight: 800, fontSize: '0.85rem' }}>{String(index + 1).padStart(2, '0')}</Box>
                <Box sx={{ minWidth: 0, flex: 1 }}>
                  <Typography component="h2" sx={{ fontFamily: FONT, fontSize: { xs: '1.05rem', sm: '1.2rem' }, fontWeight: 800, color: COLORS.dark, mb: 1 }}>{hindi ? section.hi : section.en}</Typography>
                  <Typography sx={{ fontFamily: FONT, color: COLORS.text, fontSize: '0.96rem', lineHeight: 1.9, overflowWrap: 'anywhere' }}>{hindi ? section.hindi : section.english}</Typography>
                  {index === 4 && <Link href="https://razorpay.com/privacy/" target="_blank" rel="noopener noreferrer" sx={{ display: 'inline-block', mt: 1, fontFamily: FONT, color: COLORS.purple }}>{hindi ? 'Razorpay गोपनीयता नीति' : 'Razorpay Privacy Policy'}</Link>}
                </Box>
              </Stack>
              {index < sections.length - 1 && <Divider sx={{ mt: 2.5, borderColor: COLORS.border }} />}
            </Box>
          ))}
        </Paper>
        <Paper component="section" lang={language} variant="outlined" sx={{ mt: 3, p: { xs: 2.5, sm: 3.5 }, borderRadius: 3, borderColor: COLORS.border, bgcolor: '#f4f1fc' }}>
          <Typography component="h2" sx={{ fontFamily: FONT, fontWeight: 800, fontSize: '1.25rem', color: COLORS.dark, mb: 1 }}>{hindi ? 'संपर्क एवं गोपनीयता संबंधी शिकायतें' : 'Contact and privacy enquiries'}</Typography>
          <Typography sx={{ fontFamily: FONT, color: COLORS.text, lineHeight: 1.8, mb: 2 }}>{hindi ? 'गोपनीयता, डेटा सुधार या खाता हटाने संबंधी अनुरोधों के लिए PMUMS से संपर्क करें।' : 'For privacy questions, data correction, complaints or account deletion requests, contact PMUMS.'}</Typography>
          <Stack spacing={1.5}>
            <Stack direction="row" spacing={1} alignItems="center"><EmailOutlined sx={{ color: COLORS.purple }} /><Link href="mailto:Info@pmums.com?subject=Privacy%20%2F%20Account%20Deletion%20Request" sx={{ color: COLORS.dark, fontWeight: 700 }}>Info@pmums.com</Link></Stack>
            <Stack direction="row" spacing={1} alignItems="center"><WhatsApp sx={{ color: '#15805d' }} /><Link href="https://wa.me/916262565803" target="_blank" rel="noopener noreferrer" sx={{ color: COLORS.dark, fontWeight: 700 }}>+91 6262565803</Link><Typography variant="caption" sx={{ fontFamily: FONT, color: COLORS.muted }}>{hindi ? '(केवल संदेश)' : '(messages only)'}</Typography></Stack>
            <Typography sx={{ fontFamily: FONT, color: COLORS.text, fontSize: '0.9rem', lineHeight: 1.8 }}>{hindi ? 'पंजीकृत कार्यालय: सुभाष पुरम रोड, हेलिपैड के पीछे, टीकमगढ़, मध्यप्रदेश 472001' : 'Registered office: Subhash Puram Road, behind the helipad, Tikamgarh, Madhya Pradesh 472001, India.'}</Typography>
          </Stack>
        </Paper>
      </Container>
      <Box component="footer" sx={{ bgcolor: COLORS.dark, color: '#e8e4ff', textAlign: 'center', py: 2.5, px: 2 }}>
        <Typography variant="body2" sx={{ color: '#e8e4ff', fontFamily: FONT }}>© {new Date().getFullYear()} PMUMS | <Link component={RouterLink} to="/" sx={{ color: '#fff', fontWeight: 700 }}>Home / होम</Link></Typography>
      </Box>
    </Box>
  );
};

export default PrivacyPolicy;
