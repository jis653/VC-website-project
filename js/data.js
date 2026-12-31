/**
 * Kerala Government Hospitals & Doctors Dataset
 * Grounded in Directorate of Health Services (DHS) Kerala directories.
 * Fallback helpline: DISHA 1056 / 0471-2552056.
 */
window.KERALA_PORTAL_DATA = {
  dishaHelpline: "1056",
  dishaLandline: "0471-2552056",

  districts: [
    { slug: "thiruvananthapuram", name: "Thiruvananthapuram", note: "State capital health hub & tertiary medical colleges" },
    { slug: "kollam", name: "Kollam", note: "Coastal & eastern taluk healthcare network" },
    { slug: "pathanamthitta", name: "Pathanamthitta", note: "Central Travancore district & taluk hospitals" },
    { slug: "alappuzha", name: "Alappuzha", note: "Kuttanad & coastal public health centres" },
    { slug: "kottayam", name: "Kottayam", note: "Medical College & midland referral hospitals" },
    { slug: "idukki", name: "Idukki", note: "High-range & tribal specialty health services" },
    { slug: "ernakulam", name: "Ernakulam", note: "Metro & island taluk healthcare facilities" },
    { slug: "thrissur", name: "Thrissur", note: "Central Kerala medical college & general hospitals" },
    { slug: "palakkad", name: "Palakkad", note: "District, women & children, and tribal hospitals" },
    { slug: "malappuram", name: "Malappuram", note: "Medical college, district & taluk hospitals" },
    { slug: "kozhikode", name: "Kozhikode", note: "Malabar tertiary care & beach general hospital" },
    { slug: "wayanad", name: "Wayanad", note: "Hill-district & tribal health institutions" },
    { slug: "kannur", name: "Kannur", note: "North Malabar medical college & district hospitals" },
    { slug: "kasaragod", name: "Kasaragod", note: "Northernmost district & taluk hospitals" }
  ],

  hospitals: [
    // Thiruvananthapuram
    {
      id: "tvm-gh",
      district: "thiruvananthapuram",
      name: "General Hospital Trivandrum",
      type: "General Hospital",
      city: "Thiruvananthapuram",
      pincode: "695035",
      address: "General Hospital Junction, Thiruvananthapuram – 695035",
      contact: "0471-2303870",
      doctors: [
        { id: "doc-tvm-1", name: "Dr. O.S. Syamsundar", position: "Physician", studies: "MD General Medicine", department: "General Medicine", image: null },
        { id: "doc-tvm-2", name: "Dr. Jyothish Aravind", position: "Surgeon", studies: "MS General Surgery", department: "General Surgery", image: null },
        { id: "doc-tvm-3", name: "Dr. Bipin G.I.", position: "Anaesthetist", studies: "MD Anaesthesiology", department: "Anaesthesia", image: null },
        { id: "doc-tvm-4", name: "Dr. Manju P.", position: "Assistant Surgeon", studies: "Dip. Psychological Medicine", department: "Psychiatry", image: null }
      ]
    },
    {
      id: "tvm-nedumangad",
      district: "thiruvananthapuram",
      name: "District Hospital, Nedumangad",
      type: "District Hospital",
      city: "Nedumangad",
      pincode: "695541",
      address: "District Hospital, Nedumangad P.O., Thiruvananthapuram – 695541",
      contact: "0472-2812232",
      doctors: [
        { id: "doc-ned-1", name: "Dr. Sajeev K.", position: "Physician", studies: "MD General Medicine", department: "General Medicine", image: null },
        { id: "doc-ned-2", name: "Dr. B. Sunil Kumar", position: "Surgeon", studies: "MS General Surgery", department: "General Surgery", image: null },
        { id: "doc-ned-3", name: "Dr. Simi Gopalakrishnan", position: "CMO", studies: "DNB Paediatrics", department: "Paediatrics", image: null }
      ]
    },
    {
      id: "tvm-neyyattinkara",
      district: "thiruvananthapuram",
      name: "General Hospital Neyyattinkara",
      type: "General Hospital",
      city: "Neyyattinkara",
      pincode: "695121",
      address: "The Superintendent, General Hospital Neyyattinkara – 695121",
      contact: "0471-2222205",
      doctors: [
        { id: "doc-ney-1", name: "Dr. Neema Karthikeyan", position: "Physician", studies: "MD General Medicine", department: "General Medicine", image: null },
        { id: "doc-ney-2", name: "Dr. Sreekanth D.", position: "Surgeon", studies: "MS General Surgery", department: "General Surgery", image: null },
        { id: "doc-ney-3", name: "Dr. Suja Augustin", position: "Assistant Surgeon", studies: "DGO", department: "Obstetrics & Gynaecology", image: null }
      ]
    },
    {
      id: "tvm-thycaud",
      district: "thiruvananthapuram",
      name: "W&C Hospital, Thycaud",
      type: "Specialty Hospital",
      city: "Thiruvananthapuram",
      pincode: "695014",
      address: "W&C Hospital, Thycaud, Thiruvananthapuram – 695014",
      contact: "0471-2323474",
      doctors: [
        { id: "doc-thy-1", name: "Dr. Sajith Mohan R.", position: "Assistant Surgeon", studies: "DNB Obstetrics & Gynaecology", department: "Obstetrics & Gynaecology", image: null }
      ]
    },

    // Kollam
    {
      id: "klm-dh",
      district: "kollam",
      name: "A A Rahim Memorial District Hospital",
      type: "District Hospital",
      city: "Kollam",
      pincode: "691008",
      address: "Near Taluk Kachery, Chinnakada, Kollam – 691008",
      contact: "0474-2750132",
      doctors: [
        { id: "doc-klm-1", name: "Dr. Biji S. Anand", position: "Physician", studies: "MD General Medicine", department: "General Medicine", image: null },
        { id: "doc-klm-2", name: "Dr. Muraleedharan K.P.", position: "Surgeon", studies: "MS General Surgery", department: "General Surgery", image: null },
        { id: "doc-klm-3", name: "Dr. Ushakumari S.", position: "Deputy Director", studies: "MD Paediatrics", department: "Paediatrics", image: null }
      ]
    },
    {
      id: "klm-kottarakkara",
      district: "kollam",
      name: "Taluk Head Quarters Hospital, Kottarakara",
      type: "Taluk HQ",
      city: "Kottarakara",
      pincode: "691506",
      address: "Market Jn, Kottarakara P.O., Kollam – 691506",
      contact: "0474-2452325",
      doctors: [
        { id: "doc-ktr-1", name: "Dr. Gireesh G.S.", position: "Physician", studies: "MD General Medicine", department: "General Medicine", image: null },
        { id: "doc-ktr-2", name: "Dr. Jameela Beevi", position: "Surgeon", studies: "MS General Surgery", department: "General Surgery", image: null },
        { id: "doc-ktr-3", name: "Dr. Deepa V.M.", position: "CMO", studies: "DLO ENT", department: "ENT", image: null }
      ]
    },

    // Pathanamthitta
    {
      id: "pta-gh",
      district: "pathanamthitta",
      name: "General Hospital Pathanamthitta",
      type: "General Hospital",
      city: "Pathanamthitta",
      pincode: "689645",
      address: "Near Collectorate, Pathanamthitta – 689645",
      contact: "0468-2222464",
      doctors: [
        { id: "doc-pta-1", name: "Dr. Vinod P.R.", position: "Physician", studies: "MD General Medicine", department: "General Medicine", image: null },
        { id: "doc-pta-2", name: "Dr. T.K. Shaji", position: "Surgeon", studies: "MS General Surgery", department: "General Surgery", image: null },
        { id: "doc-pta-3", name: "Dr. Oommen Modayil G.", position: "Assistant Surgeon", studies: "MS ENT", department: "ENT", image: null }
      ]
    },
    {
      id: "pta-adoor",
      district: "pathanamthitta",
      name: "General Hospital Adoor",
      type: "General Hospital",
      city: "Adoor",
      pincode: "691523",
      address: "General Hospital Adoor, Pathanamthitta – 691523",
      contact: "04734-224052",
      doctors: [
        { id: "doc-ado-1", name: "Dr. Harees Habeeb", position: "Physician", studies: "MD General Medicine", department: "General Medicine", image: null },
        { id: "doc-ado-2", name: "Dr. Shyma", position: "Assistant Surgeon", studies: "DGO", department: "Obstetrics & Gynaecology", image: null },
        { id: "doc-ado-3", name: "Dr. Heleena Peter", position: "CMO", studies: "DNB Dermatology & Venereology", department: "Dermatology", image: null }
      ]
    },

    // Alappuzha
    {
      id: "alp-gh",
      district: "alappuzha",
      name: "General Hospital Alappuzha",
      type: "General Hospital",
      city: "Alappuzha",
      pincode: "688011",
      address: "General Hospital, Alappuzha – 688011",
      contact: "0477-2253324",
      doctors: [
        { id: "doc-alp-1", name: "Dr. P. Vijayakumar", position: "Physician", studies: "MD General Medicine", department: "General Medicine", image: null },
        { id: "doc-alp-2", name: "Dr. Jasmine Kabeer", position: "Civil Surgeon", studies: "MS General Surgery", department: "General Surgery", image: null },
        { id: "doc-alp-3", name: "Dr. Aparna P.", position: "Assistant Surgeon", studies: "MD D&V", department: "Dermatology", image: null }
      ]
    },
    {
      id: "alp-mavelikkara",
      district: "alappuzha",
      name: "District Hospital Mavelikara",
      type: "District Hospital",
      city: "Mavelikara",
      pincode: "690102",
      address: "District Hospital, Mavelikara, Alappuzha – 690102",
      contact: "0479-2302255",
      doctors: [
        { id: "doc-mav-1", name: "Dr. V. Vijayakumar", position: "Physician", studies: "MD General Medicine", department: "General Medicine", image: null },
        { id: "doc-mav-2", name: "Dr. Devaki Kutty S.", position: "Assistant Surgeon", studies: "Dip. O&G", department: "Obstetrics & Gynaecology", image: null }
      ]
    },

    // Kottayam
    {
      id: "ktm-gh",
      district: "kottayam",
      name: "General Hospital Kottayam",
      type: "General Hospital",
      city: "Kottayam",
      pincode: "686001",
      address: "Opposite Mammen Mappila Hall, Kottayam – 686001",
      contact: "0481-2563611",
      doctors: [
        { id: "doc-ktm-1", name: "Dr. Sindhi G. Nair", position: "Physician", studies: "MD General Medicine", department: "General Medicine", image: null },
        { id: "doc-ktm-2", name: "Dr. Nevin Jose", position: "Surgeon", studies: "MS General Surgery", department: "General Surgery", image: null },
        { id: "doc-ktm-3", name: "Dr. Christy Cathreen Thomas", position: "CMO", studies: "MD Paediatrics", department: "Paediatrics", image: null }
      ]
    },
    {
      id: "ktm-mch",
      district: "kottayam",
      name: "Govt. Medical College Hospital Kottayam",
      type: "Medical College",
      city: "Kottayam",
      pincode: "686008",
      address: "Gandhinagar P.O., Kottayam – 686008",
      contact: "0481-2597311",
      doctors: [
        { id: "doc-ktm-mc1", name: "Dr. Unnikrishnan S.", position: "Assistant Surgeon", studies: "MD General Medicine", department: "General Medicine", image: null }
      ]
    },

    // Idukki
    {
      id: "idk-mch",
      district: "idukki",
      name: "Govt. Medical College Hospital Idukki (DH Idukki)",
      type: "Medical College",
      city: "Cheruthony",
      pincode: "685602",
      address: "Idukki Colony P.O., Cheruthony, Idukki – 685602",
      contact: "04862-233076",
      doctors: [
        { id: "doc-idk-1", name: "Dr. Deepesh V.V.", position: "Physician", studies: "MD General Medicine", department: "General Medicine", image: null },
        { id: "doc-idk-2", name: "Dr. Aju Cyriac", position: "Surgeon", studies: "MS General Surgery", department: "General Surgery", image: null },
        { id: "doc-idk-3", name: "Dr. V.S. Sajeev", position: "Deputy Superintendent", studies: "MS ENT", department: "ENT", image: null }
      ]
    },
    {
      id: "idk-thodupuzha",
      district: "idukki",
      name: "District Hospital Thodupuzha",
      type: "District Hospital",
      city: "Thodupuzha",
      pincode: "685585",
      address: "District Hospital, Thodupuzha, Idukki – 685585",
      contact: "04862-222630",
      doctors: [
        { id: "doc-tdp-1", name: "Dr. Sijo Kunjachan", position: "Physician", studies: "MD General Medicine", department: "General Medicine", image: null },
        { id: "doc-tdp-2", name: "Dr. Sibi Mol O.A.", position: "CMO", studies: "Dip. O&G", department: "Obstetrics & Gynaecology", image: null }
      ]
    },

    // Ernakulam
    {
      id: "ekm-gh",
      district: "ernakulam",
      name: "General Hospital Ernakulam",
      type: "General Hospital",
      city: "Ernakulam",
      pincode: "682011",
      address: "Hospital Road, Ernakulam – 682011",
      contact: "0484-2361251",
      doctors: [
        { id: "doc-ekm-1", name: "Dr. Prashath U.T.", position: "Consultant", studies: "MD General Medicine", department: "General Medicine", image: null },
        { id: "doc-ekm-2", name: "Dr. Saji Mathew", position: "Consultant", studies: "MS General Surgery", department: "General Surgery", image: null },
        { id: "doc-ekm-3", name: "Dr. Chitra S.", position: "CMO", studies: "MS ENT", department: "ENT", image: null },
        { id: "doc-ekm-4", name: "Dr. Sajith John", position: "Assistant Surgeon", studies: "DCH", department: "Paediatrics", image: null }
      ]
    },
    {
      id: "ekm-aluva",
      district: "ernakulam",
      name: "District Hospital Aluva",
      type: "District Hospital",
      city: "Aluva",
      pincode: "683101",
      address: "Near KSRTC Bus Stand, Aluva, Ernakulam – 683101",
      contact: "0484-2624040",
      doctors: [
        { id: "doc-alu-1", name: "Dr. Vivek Stephen", position: "Jr. Consultant", studies: "MD General Medicine", department: "General Medicine", image: null },
        { id: "doc-alu-2", name: "Dr. Sajith Chandran", position: "Consultant", studies: "MS General Surgery", department: "General Surgery", image: null }
      ]
    },

    // Thrissur
    {
      id: "tsr-gh",
      district: "thrissur",
      name: "General Hospital Thrissur",
      type: "General Hospital",
      city: "Thrissur",
      pincode: "680001",
      address: "General Hospital, Thrissur – 680001",
      contact: "0487-2332023",
      doctors: [
        { id: "doc-tsr-1", name: "Dr. Sumesh", position: "Physician", studies: "MD General Medicine", department: "General Medicine", image: null },
        { id: "doc-tsr-2", name: "Dr. Praveen T.M.", position: "Surgeon", studies: "DNB General Surgery", department: "General Surgery", image: null },
        { id: "doc-tsr-3", name: "Dr. Joe Kuruvila", position: "Anaesthetist", studies: "MD Anaesthesiology", department: "Anaesthesia", image: null }
      ]
    },
    {
      id: "tsr-irinjalakuda",
      district: "thrissur",
      name: "General Hospital Irinjalakuda",
      type: "General Hospital",
      city: "Irinjalakuda",
      pincode: "680121",
      address: "Railway Station Road, Near Tana Junction, Irinjalakuda – 680121",
      contact: "0480-2825229",
      doctors: [
        { id: "doc-ijk-1", name: "Dr. Uma Devi K.", position: "Assistant Surgeon", studies: "DNB General Medicine", department: "General Medicine", image: null },
        { id: "doc-ijk-2", name: "Dr. Rajeena Raman", position: "Assistant Surgeon", studies: "Dip. Anaesthesiology", department: "Anaesthesia", image: null }
      ]
    },

    // Palakkad
    {
      id: "pkd-dh",
      district: "palakkad",
      name: "District Hospital Palakkad",
      type: "District Hospital",
      city: "Palakkad",
      pincode: "678001",
      address: "Govt. District Hospital, Palakkad – 678001",
      contact: "0491-2534524",
      doctors: [
        { id: "doc-pkd-1", name: "Dr. Manoj P.G.", position: "Assistant Surgeon", studies: "MD General Medicine", department: "General Medicine", image: null },
        { id: "doc-pkd-2", name: "Dr. Joyse Joseph", position: "Assistant Surgeon", studies: "MS Ortho", department: "Orthopaedic Surgery", image: null },
        { id: "doc-pkd-3", name: "Dr. Aagi S. Valentine", position: "Anaesthetist", studies: "MD Anaesthesiology", department: "Anaesthesia", image: null }
      ]
    },
    {
      id: "pkd-wc",
      district: "palakkad",
      name: "Women And Children Hospital Palakkad",
      type: "Specialty Hospital",
      city: "Palakkad",
      pincode: "678001",
      address: "Women And Children Hospital, Palakkad – 678001",
      contact: "0491-2544424",
      doctors: [
        { id: "doc-pwc-1", name: "Dr. Resmi N.R.", position: "Assistant Surgeon", studies: "MS O&G", department: "Obstetrics & Gynaecology", image: null },
        { id: "doc-pwc-2", name: "Dr. Amrish T.T.", position: "Assistant Surgeon", studies: "DCH", department: "Paediatrics", image: null }
      ]
    },

    // Malappuram
    {
      id: "mlp-mch",
      district: "malappuram",
      name: "Government Medical College Hospital, Manjeri",
      type: "Medical College",
      city: "Manjeri",
      pincode: "676121",
      address: "Manjeri P.O., Malappuram Dist – 676121",
      contact: "0483-2766425",
      doctors: [
        { id: "doc-mlp-1", name: "Dr. Niyas", position: "Jr. Consultant", studies: "MD General Medicine", department: "General Medicine", image: null },
        { id: "doc-mlp-2", name: "Dr. Shaju Thomas", position: "Surgeon", studies: "MS General Surgery", department: "General Surgery", image: null },
        { id: "doc-mlp-3", name: "Dr. Najla E.P.", position: "Assistant Surgeon", studies: "DCH", department: "Paediatrics", image: null }
      ]
    },
    {
      id: "mlp-tirur",
      district: "malappuram",
      name: "Gov. District Hospital Tirur",
      type: "District Hospital",
      city: "Tirur",
      pincode: "676104",
      address: "Civil Station Road, Trikkandiyur P.O., Tirur – 676104",
      contact: "0494-2422044",
      doctors: [
        { id: "doc-tir-1", name: "Dr. Murali Krishnan M.", position: "Assistant Surgeon", studies: "MD General Medicine", department: "General Medicine", image: null },
        { id: "doc-tir-2", name: "Dr. Jayasree C.", position: "Superintendent", studies: "MS O&G", department: "Obstetrics & Gynaecology", image: null }
      ]
    },

    // Kozhikode
    {
      id: "kkd-gh",
      district: "kozhikode",
      name: "Government General Hospital Kozhikode",
      type: "General Hospital",
      city: "Kozhikode",
      pincode: "673032",
      address: "Govt. General Hospital, Kozhikode Beach – 673032",
      contact: "0495-2365917",
      doctors: [
        { id: "doc-kkd-1", name: "Dr. Jameel Shajir", position: "Physician", studies: "MD General Medicine", department: "General Medicine", image: null },
        { id: "doc-kkd-2", name: "Dr. Baburajan V.", position: "Surgeon", studies: "MS General Surgery", department: "General Surgery", image: null },
        { id: "doc-kkd-3", name: "Dr. Jisha P.", position: "CMO", studies: "DLO ENT", department: "ENT", image: null }
      ]
    },
    {
      id: "kkd-mch",
      district: "kozhikode",
      name: "Medical College Kozhikode",
      type: "Medical College",
      city: "Kozhikode",
      pincode: "673008",
      address: "Medical College Hospital, Kozhikode – 673008",
      contact: "0495-2350216",
      doctors: [
        { id: "doc-kkd-mc1", name: "Dr. Roby Kuriakose", position: "Anaesthetist", studies: "MD Anaesthesiology", department: "Anaesthesia", image: null }
      ]
    },

    // Wayanad
    {
      id: "wyd-mananthavady",
      district: "wayanad",
      name: "District Hospital Mananthavady",
      type: "District Hospital",
      city: "Mananthavady",
      pincode: "670645",
      address: "District Hospital, Mananthavady, Wayanad – 670645",
      contact: "04935-240264",
      doctors: [
        { id: "doc-wyd-1", name: "Dr. Gokul Dev", position: "Physician", studies: "MD General Medicine", department: "General Medicine", image: null },
        { id: "doc-wyd-2", name: "Dr. Sreelekha C.P.", position: "Surgeon", studies: "MS General Surgery", department: "General Surgery", image: null },
        { id: "doc-wyd-3", name: "Dr. Deepthi Balakrishnan", position: "Assistant Surgeon", studies: "Dip PMR, MD", department: "PMR", image: null }
      ]
    },
    {
      id: "wyd-kalpetta",
      district: "wayanad",
      name: "General Hospital Kalpetta",
      type: "General Hospital",
      city: "Kainatty",
      pincode: "673122",
      address: "Govt. General Hospital, Kainatty, Kalpetta – 673122",
      contact: "04936-202290",
      doctors: [
        { id: "doc-kal-1", name: "Dr. Afsal N.C.", position: "Assistant Surgeon", studies: "DCH", department: "Paediatrics", image: null },
        { id: "doc-kal-2", name: "Dr. Silva Ummar", position: "Anaesthetist", studies: "MD Anaesthesiology", department: "Anaesthesia", image: null }
      ]
    },

    // Kannur
    {
      id: "knr-dh",
      district: "kannur",
      name: "District Hospital Kannur",
      type: "District Hospital",
      city: "Kannur",
      pincode: "670017",
      address: "Fort Road, Kannur – 670017",
      contact: "0497-2731234",
      doctors: [
        { id: "doc-knr-1", name: "Dr. Abhilash N.", position: "Physician", studies: "MD General Medicine", department: "General Medicine", image: null },
        { id: "doc-knr-2", name: "Dr. Shaheeda K.B.", position: "Assistant Surgeon", studies: "MD Pathology", department: "Pathology", image: null }
      ]
    },
    {
      id: "knr-thalassery",
      district: "kannur",
      name: "General Hospital Thalassery",
      type: "General Hospital",
      city: "Thalassery",
      pincode: "670101",
      address: "General Hospital, Thalassery, Kannur – 670101",
      contact: "0490-2343235",
      doctors: [
        { id: "doc-tly-1", name: "Dr. Pushparaj", position: "Anaesthetist", studies: "MD Anaesthesiology", department: "Anaesthesia", image: null }
      ]
    },

    // Kasaragod
    {
      id: "ksd-gh",
      district: "kasaragod",
      name: "Govt General Hospital Kasaragod",
      type: "General Hospital",
      city: "Kasaragod",
      pincode: "671121",
      address: "General Hospital, Kasaragod – 671121",
      contact: "04994-230080",
      doctors: [
        { id: "doc-ksd-1", name: "Dr. Kunjiraman A.", position: "Physician", studies: "MD General Medicine", department: "General Medicine", image: null },
        { id: "doc-ksd-2", name: "Dr. Ninith P.N.", position: "RMO", studies: "MS General Surgery", department: "General Surgery", image: null }
      ]
    },
    {
      id: "ksd-kanhangad",
      district: "kasaragod",
      name: "District Hospital Kanhangad",
      type: "District Hospital",
      city: "Balla",
      pincode: "671351",
      address: "District Hospital Kanhangad, Balla, Kasaragod – 671351",
      contact: "0467-2203095",
      doctors: [
        { id: "doc-knh-1", name: "Dr. Rajesh Ramachandran", position: "Physician", studies: "MD General Medicine", department: "General Medicine", image: null },
        { id: "doc-knh-2", name: "Dr. Ravindran K.O.", position: "Assistant Surgeon", studies: "MS General Surgery", department: "General Surgery", image: null },
        { id: "doc-knh-3", name: "Dr. Renu Joy", position: "Assistant Surgeon", studies: "MS ENT", department: "ENT", image: null }
      ]
    }
  ]
};
