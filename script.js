/* ============================================================
   DATA & STATE
   ============================================================ */
var DOCTORS_DEFAULT=[
  {name:'dr. Ahmad Fauzi, Sp.PD',sip:'1234567890123456',poli:'Poli Internal'},
  {name:'dr. Budi Santoso, Sp.B',sip:'2345678901234567',poli:'Poli Bedah'},
  {name:'dr. Cindy Wijaya, Sp.A',sip:'3456789012345678',poli:'Poli Anak'},
  {name:'dr. Dewi Lestari, Sp.OG',sip:'4567890123456789',poli:'Poli Obgyn'},
  {name:'dr. Eko Prasetyo, Sp.PD',sip:'5678901234567890',poli:'Poli Internal'},
  {name:'dr. Fitri Handayani, dr.',sip:'6789012345678901',poli:'Poli Umum'},
  {name:'dr. Gunawan Wibisono, Sp.B',sip:'7890123456789012',poli:'Poli Bedah'},
  {name:'dr. Hana Pertiwi, dr.',sip:'8901234567890123',poli:'IGD'}
];
var ICD10_DATA=[
  {code:'I10',name:'Hipertensi esensial (primer)'},{code:'I11.9',name:'Penyakit jantung hipertensi tanpa gagal jantung kongestif'},
  {code:'I20.9',name:'Angina pektoris tidak spesifik'},{code:'I21.9',name:'Infark miokard akut tidak spesifik'},
  {code:'I25.1',name:'Penyakit arteri koroner aterosklerotik'},{code:'I50.0',name:'Gagal jantung kongestif kiri'},
  {code:'I50.9',name:'Gagal jantung tidak spesifik'},{code:'J06.9',name:'Infeksi saluran pernapasan atas akut tidak spesifik'},
  {code:'J11.1',name:'Influenza karena virus tidak teridentifikasi'},{code:'J18.9',name:'Pneumonia tidak spesifik'},
  {code:'J44.1',name:'COPD dengan eksaserbasi akut tidak spesifik'},{code:'J45.9',name:'Asma tidak spesifik'},
  {code:'K29.7',name:'Gastritis tidak spesifik'},{code:'K35.9',name:'Apendisitis akut tidak spesifik'},
  {code:'K40.9',name:'Hernia inguinalis bilateral tanpa gangrene'},{code:'K80.2',name:'Kolelitiasis tanpa kolesistitis'},
  {code:'K81.9',name:'Kolesistitis tidak spesifik'},{code:'E11.9',name:'Diabetes mellitus tipe 2 tanpa komplikasi'},
  {code:'E78.5',name:'Hiperlipidemia tidak spesifik'},{code:'N18.9',name:'Gagal ginjal kronis tidak spesifik'},
  {code:'N39.0',name:'Infeksi saluran kemih tidak spesifik'},{code:'M54.5',name:'Nyeri punggung bawah'},
  {code:'G43.9',name:'Migrain tidak spesifik'},{code:'A09',name:'Diare dan gastroenteritis yang diduga berasal dari infeksi'},
  {code:'D50.9',name:'Anemia defisiensi besi tidak spesifik'},{code:'O80',name:'Persalinan spontan tunggal'},
  {code:'Z87.891',name:'Riwayat penyakit kardiovaskular pribadi'}
];
var ICD9_DATA=[
  {code:'99.81',name:'Hipotermia terapeutik'},{code:'96.04',name:'Intubasi endotrakeal'},
  {code:'96.71',name:'Ventilasi mekanik kontinu < 96 jam'},{code:'96.72',name:'Ventilasi mekanik kontinu >= 96 jam'},
  {code:'88.72',name:'USG doppler echocardiography'},{code:'88.76',name:'USG abdomen lengkap'},
  {code:'87.41',name:'CT scan thorax dengan kontras'},{code:'87.03',name:'CT scan kepala tanpa kontras'},
  {code:'88.38',name:'CT scan abdomen/pelvis'},{code:'89.13',name:'EEG'},
  {code:'93.39',name:'Terapi fisik lainnya'},{code:'99.04',name:'Transfusi darah whole blood'},
  {code:'99.05',name:'Transfusi PRC'},{code:'45.13',name:'Endoskopi esofagogastroduodenoskopi'},
  {code:'51.22',name:'Laparoskopi diagnostik'},{code:'47.01',name:'Apendiktomi laparoskopik'},
  {code:'53.01',name:'Perbaikan hernia inguinalis langsung'},{code:'65.4',name:'Seksi sesar'},
  {code:'37.21',name:'Kateterisasi jantung kanan'},{code:'36.07',name:'Pemasangan stent koroner'},
  {code:'81.51',name:'Total hip replacement'},{code:'81.54',name:'Total knee replacement'},
  {code:'86.22',name:'Eksisi lesi kulit'},{code:'54.11',name:'Laparotomi eksplorasi'},
  {code:'38.93',name:'Pemasangan CVP kateter'}
];
var LOGO_URL='https://z-cdn-media.chatglm.cn/files/909a589f-67c9-4a2f-8f82-d20750fcc6c8.jpg?auth_key=1882866044-dfff8e98fdcc4993bdc4fcaaa2cf572b-0-46fc5621b65526969f1f48b54cad0c39';

function getDefaultPatients(){
  return [
    {rm:'RM-2025-001',nama:'Siti Aminah',nik:'3174055609830002',tglLahir:'1983-09-16',jk:'Perempuan',pendidikan:'S1',nikah:'Kawin',pekerjaan:'Guru',alamat:'Jl. Merdeka No.15, Grogol, Jakarta Barat',telp:'081234567890',tglMasuk:'2025-01-05',tglKeluar:'2025-01-12',poli:'Poli Internal',dokter:'dr. Ahmad Fauzi, Sp.PD',bayar:'BPJS Kesehatan',ruang:'Mawar 2',status:'Lengkap'},
    {rm:'RM-2025-002',nama:'Budi Prasetyo',nik:'3175041209780003',tglLahir:'1978-12-04',jk:'Laki-laki',pendidikan:'SMA/SMK',nikah:'Kawin',pekerjaan:'Wiraswasta',alamat:'Jl. Raya Kebon Jeruk No.88, Jakarta Barat',telp:'082345678901',tglMasuk:'2025-01-10',tglKeluar:'2025-01-15',poli:'Poli Bedah',dokter:'dr. Budi Santoso, Sp.B',bayar:'Umum/Pribadi',ruang:'Anggrek 1',status:'Lengkap'},
    {rm:'RM-2025-003',nama:'Anisa Rahma',nik:'3174064503050004',tglLahir:'2005-05-04',jk:'Perempuan',pendidikan:'SMP',nikah:'Belum Kawin',pekerjaan:'Pelajar',alamat:'Jl. Tanjung Duren Selatan No.22, Jakarta Barat',telp:'083456789012',tglMasuk:'2025-01-15',tglKeluar:'',poli:'Poli Anak',dokter:'dr. Cindy Wijaya, Sp.A',bayar:'Asuransi',ruang:'Melati 1',status:'Draft'},
    {rm:'RM-2025-004',nama:'Hendra Gunawan',nik:'3175032805700005',tglLahir:'1970-03-28',jk:'Laki-laki',pendidikan:'D3',nikah:'Kawin',pekerjaan:'Karyawan Swasta',alamat:'Jl. Daan Mogot Raya No.120, Jakarta Barat',telp:'084567890123',tglMasuk:'2025-02-01',tglKeluar:'2025-02-08',poli:'Poli Internal',dokter:'dr. Eko Prasetyo, Sp.PD',bayar:'BPJS Kesehatan',ruang:'Mawar 5',status:'Lengkap'},
    {rm:'RM-2025-005',nama:'Dewi Sartika',nik:'3174072112950006',tglLahir:'1995-12-21',jk:'Perempuan',pendidikan:'S1',nikah:'Kawin',pekerjaan:'Karyawan BUMN',alamat:'Jl. Lapangan Bola No.5, Palmerah, Jakarta Barat',telp:'085678901234',tglMasuk:'2025-02-05',tglKeluar:'2025-02-07',poli:'Poli Obgyn',dokter:'dr. Dewi Lestari, Sp.OG',bayar:'Asuransi',ruang:'Dahlia 3',status:'Menunggu Verifikasi'},
    {rm:'RM-2025-006',nama:'Rizky Fajar',nik:'3175011506880007',tglLahir:'1988-06-15',jk:'Laki-laki',pendidikan:'SMA/SMK',nikah:'Kawin',pekerjaan:'Sopir',alamat:'Jl. Puri Indah Raya No.33, Kembangan, Jakarta Barat',telp:'086789012345',tglMasuk:'2025-02-10',tglKeluar:'',poli:'IGD',dokter:'dr. Hana Pertiwi, dr.',bayar:'Umum/Pribadi',ruang:'IGD 2',status:'Draft'},
    {rm:'RM-2025-007',nama:'Maria Susanti',nik:'3174080908650008',tglLahir:'1965-08-09',jk:'Perempuan',pendidikan:'SD',nikah:'Cerai Hidup',pekerjaan:'Ibu Rumah Tangga',alamat:'Jl. Taman Sari No.77, Tambora, Jakarta Barat',telp:'087890123456',tglMasuk:'2025-02-15',tglKeluar:'2025-02-20',poli:'Poli Umum',dokter:'dr. Fitri Handayani, dr.',bayar:'BPJS Kesehatan',ruang:'Melati 3',status:'Lengkap'},
    {rm:'RM-2025-008',nama:'Agus Supriyadi',nik:'3175022210500009',tglLahir:'1950-10-22',jk:'Laki-laki',pendidikan:'SMP',nikah:'Kawin',pekerjaan:'Pensiunan',alamat:'Jl. Kebayoran Lama No.44, Kebayoran Lama, Jakarta Selatan',telp:'088901234567',tglMasuk:'2025-03-01',tglKeluar:'2025-03-10',poli:'Poli Bedah',dokter:'dr. Gunawan Wibisono, Sp.B',bayar:'BPJS Kesehatan',ruang:'Anggrek 4',status:'Menunggu Verifikasi'}
  ];
}
function getDefaultResumes(){
  return [
    {rm:'RM-2025-001',tglMasuk:'2025-01-05',tglKeluar:'2025-01-12',ruang:'Mawar 2',dpjp:'dr. Ahmad Fauzi, Sp.PD',rawatBersama:'Tidak',caraMasuk:'Poliklinik',bayar:'BPJS Kesehatan',diagMasuk:['Hipertensi esensial','Nyeri kepala','Gangguan tidur'],riwayat:'Pasien datang dengan keluhan nyeri kepala sejak 2 minggu. Riwayat hipertensi sejak 5 tahun lalu.',fisik:'Kesadaran compos mentis, TD 160/100 mmHg, N 88x/mnt, S 36.8C, RR 20x/mnt. Jantung: I normal.',td:'160/100 mmHg',nadi:'88 x/mnt',suhu:'36.8 C',rr:'20 x/mnt',spo2:'98 %',lab:'Hb 13.2 g/dL, Leukosit 7800/uL, GDS 180 mg/dL, Kolesterol Total 265 mg/dL',penunjang:'ECG: LVH, Rontgen thorax: kardiomegali ringan',diagUtama:'Hipertensi esensial (primer)',diagUtamaICD:'I10',diagSekunder:[{nama:'Diabetes mellitus tipe 2 tanpa komplikasi',icd:'E11.9'},{nama:'Hiperlipidemia tidak spesifik',icd:'E78.5'}],tindakan:[{nama:'Kateterisasi jantung kanan',icd:'37.21'},{nama:'USG doppler echocardiography',icd:'88.72'}],pengobatan:'Amlodipin 5 mg 1x1, Captopril 25 mg 3x1, Metformin 500 mg 2x1, Simvastatin 20 mg 1x1 malam',kondisiPulang:'Diijinkan Pulang',caraPulang:'Diijinkan Pulang',kondisiPulangDesc:'TD terkontrol 130/85, keluhan berkurang',kontrol:'2025-01-19',tindakLanjut:'Kontrol 1 minggu, diet rendah garam dan gula, olahraga teratur',sip:'1234567890123456',namaDPJP:'dr. Ahmad Fauzi, Sp.PD',hasSignature:true,status:'Lengkap',created:'2025-01-12 10:30',modified:'2025-01-12 14:00'},
    {rm:'RM-2025-002',tglMasuk:'2025-01-10',tglKeluar:'2025-01-15',ruang:'Anggrek 1',dpjp:'dr. Budi Santoso, Sp.B',rawatBersama:'Tidak',caraMasuk:'IGD',bayar:'Umum/Pribadi',diagMasuk:['Nyeri abdomen kanan bawah','Mual muntah','Demam'],riwayat:'Pasien datang ke IGD dengan keluhan nyeri perut kanan bawah sejak 1 hari.',fisik:'Compos mentis, TD 120/80 mmHg, N 92x/mnt, S 38.2C, RR 22x/mnt. Tenderness kuadran kanan bawah (+), Rovsing (+).',td:'120/80 mmHg',nadi:'92 x/mnt',suhu:'38.2 C',rr:'22 x/mnt',spo2:'97 %',lab:'Hb 14.5 g/dL, Leukosit 15800/uL (neutrofil 82%)',penunjang:'USG abdomen: appendiks membesar diameter > 6mm',diagUtama:'Apendisitis akut tidak spesifik',diagUtamaICD:'K35.9',diagSekunder:[],tindakan:[{nama:'Apendiktomi laparoskopik',icd:'47.01'}],pengobatan:'Ceftriaxon 1 gr 2x1 IV, Metronidazole 500 mg 3x1 IV, Ketorolac 30 mg 3x1 IV',kondisiPulang:'Diijinkan Pulang',caraPulang:'Diijinkan Pulang',kondisiPulangDesc:'Luka operasi bersih, tidak ada keluhan nyeri',kontrol:'2025-01-22',tindakLanjut:'Kontrol 7 hari pasca operasi, perawatan luka, diet cair lunak',sip:'2345678901234567',namaDPJP:'dr. Budi Santoso, Sp.B',hasSignature:true,status:'Lengkap',created:'2025-01-15 09:00',modified:'2025-01-15 11:30'}
  ];
}

var patients=[],resumes=[],doctors=[],activities=[];
var currentStep=1,currentEditRM=null,diagSekunderCount=0,tindakanCount=0;
var chartInstances={},sigPad={drawing:false,hasData:false};
var icdTarget={codeField:'',nameField:'',tab:'icd10'};

/* ============================================================
   INISIALISASI
   ============================================================ */
async function init(){
  await loadData();populateDoctorSelects();updateClock();
  setInterval(updateClock,1000);setupEventListeners();
  if(localStorage.getItem('eresume_logged')==='true'){showApp();}
}
async function loadData(){
  try {
    let resP = await fetch('api/api.php?resource=patients');
    if(resP.ok) patients = await resP.json();
    let resR = await fetch('api/api.php?resource=resumes');
    if(resR.ok) resumes = await resR.json();
    let resD = await fetch('api/api.php?resource=doctors');
    if(resD.ok) doctors = await resD.json();
  } catch (e) {
    console.error('Fetch error:', e);
    patients=JSON.parse(localStorage.getItem('eresume_patients'))||getDefaultPatients();
    resumes=JSON.parse(localStorage.getItem('eresume_resumes'))||getDefaultResumes();
    doctors=JSON.parse(localStorage.getItem('eresume_doctors'))||DOCTORS_DEFAULT.slice();
  }
  activities=JSON.parse(localStorage.getItem('eresume_activities'))||[];
}
function saveData(){
  localStorage.setItem('eresume_activities',JSON.stringify(activities));
}
function setupEventListeners(){
  document.getElementById('sidebarToggle').addEventListener('click',toggleSidebar);
  document.getElementById('mobileMenuBtn').addEventListener('click',function(){document.getElementById('sidebar').classList.toggle('mobile-open');});
  document.querySelectorAll('.nav-link-sidebar[data-page]').forEach(function(el){el.addEventListener('click',function(){navigateTo(this.dataset.page);});});
  document.getElementById('logoutBtn').addEventListener('click',logout);
  setupSignature();
}

/* ============================================================
   LOGIN / LOGOUT
   ============================================================ */
async function handleLogin(e){
  e.preventDefault();
  var u=document.getElementById('loginUser').value.trim(),p=document.getElementById('loginPass').value;
  try {
    let res = await fetch('api/api.php?resource=login', {
      method: 'POST', body: JSON.stringify({ username: u, password: p }), headers: { 'Content-Type': 'application/json' }
    });
    let data = await res.json();
    if(res.ok && data.success) {
      localStorage.setItem('eresume_logged','true');showApp();
    } else {
      document.getElementById('loginError').classList.add('show');setTimeout(function(){document.getElementById('loginError').classList.remove('show');},3000);
    }
  } catch (err) {
    document.getElementById('loginError').classList.add('show');setTimeout(function(){document.getElementById('loginError').classList.remove('show');},3000);
  }
  return false;
}
function logout(){
  showConfirm('Logout','Apakah Anda yakin ingin keluar?',function(){
    localStorage.removeItem('eresume_logged');document.getElementById('appContainer').style.display='none';document.getElementById('loginPage').style.display='flex';document.getElementById('loginUser').value='';document.getElementById('loginPass').value='';showToast('Berhasil logout','success');
  });
}
function showApp(){
  document.getElementById('loginPage').style.display='none';document.getElementById('appContainer').style.display='block';document.getElementById('regRM').value=generateRM();updateDashboard();navigateTo('dashboard');
}

/* ============================================================
   NAVIGASI
   ============================================================ */
function navigateTo(page){
  document.querySelectorAll('.page').forEach(function(p){p.classList.remove('active');});
  var t=document.getElementById('page-'+page);if(t)t.classList.add('active');
  document.querySelectorAll('.nav-link-sidebar').forEach(function(n){n.classList.remove('active');});
  var nl=document.querySelector('.nav-link-sidebar[data-page="'+page+'"]');if(nl)nl.classList.add('active');
  var titles={dashboard:'Dashboard',pendaftaran:'Pendaftaran Pasien','data-pasien':'Data Pasien',resume:'Resume Medis','edit-resume':'Editor Resume',rekap:'Rekap Resume',verifikasi:'Verifikasi Resume',laporan:'Laporan Pemetaan',validasi:'Validasi Tanda Tangan',pengaturan:'Pengaturan'};
  document.getElementById('pageTitle').textContent=titles[page]||page;
  document.getElementById('sidebar').classList.remove('mobile-open');
  if(page==='dashboard')updateDashboard();if(page==='data-pasien')loadPasienTable();if(page==='resume')loadResumeList();if(page==='rekap')loadRekap();if(page==='verifikasi')loadVerifikasi();if(page==='laporan')initLaporanCharts();if(page==='pengaturan')loadSettings();
}
function toggleSidebar(){
  var sb=document.getElementById('sidebar'),mw=document.getElementById('mainWrapper');sb.classList.toggle('collapsed');mw.classList.toggle('expanded');
  sb.querySelector('.sidebar-toggle i').className=sb.classList.contains('collapsed')?'fas fa-chevron-right':'fas fa-chevron-left';
}

/* ============================================================
   JAM & TOAST & KONFIRMASI
   ============================================================ */
function updateClock(){
  var n=new Date(),h=String(n.getHours()).padStart(2,'0'),m=String(n.getMinutes()).padStart(2,'0'),s=String(n.getSeconds()).padStart(2,'0');
  document.getElementById('clockTime').textContent=h+':'+m+':'+s;
  var days=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'],months=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
  document.getElementById('clockDate').textContent=days[n.getDay()]+', '+n.getDate()+' '+months[n.getMonth()]+' '+n.getFullYear();
}
function showToast(msg,type){
  type=type||'success';var c=document.getElementById('toastContainer');
  var icons={success:'fas fa-check-circle',error:'fas fa-times-circle',warning:'fas fa-exclamation-triangle'},colors={success:'var(--success)',error:'var(--danger)',warning:'var(--warning)'};
  var t=document.createElement('div');t.className='toast-custom '+(type==='success'?'':type);
  t.innerHTML='<i class="toast-icon '+icons[type]+'" style="color:'+colors[type]+'"></i><span class="toast-msg">'+msg+'</span>';
  c.appendChild(t);setTimeout(function(){t.style.animation='slideOut .3s ease forwards';setTimeout(function(){if(t.parentNode)t.parentNode.removeChild(t);},300);},3000);
}
function showConfirm(title,msg,onYes){
  document.getElementById('confirmTitle').textContent=title;document.getElementById('confirmMsg').textContent=msg;document.getElementById('confirmModal').classList.add('show');
  var btn=document.getElementById('confirmYesBtn'),nb=btn.cloneNode(true);btn.parentNode.replaceChild(nb,btn);nb.id='confirmYesBtn';
  nb.addEventListener('click',function(){closeConfirm();if(onYes)onYes();});
}
function closeConfirm(){document.getElementById('confirmModal').classList.remove('show');}

/* ============================================================
   GENERATE NO. RM
   ============================================================ */
function generateRM(){
  var y=new Date().getFullYear(),max=0;
  patients.forEach(function(p){var m=p.rm.match(/RM-(\d+)-(\d+)/);if(m&&parseInt(m[1])===y){var n=parseInt(m[2]);if(n>max)max=n;}});
  return 'RM-'+y+'-'+String(max+1).padStart(3,'0');
}

/* ============================================================
   PENDAFTARAN
   ============================================================ */
function nextStep(){
  if(!validateStep(currentStep))return;
  if(currentStep<4){document.getElementById('stepContent'+currentStep).style.display='none';currentStep++;document.getElementById('stepContent'+currentStep).style.display='block';updateStepUI();}
  else{submitRegistration();}
}
function prevStep(){
  if(currentStep>1){document.getElementById('stepContent'+currentStep).style.display='none';currentStep--;document.getElementById('stepContent'+currentStep).style.display='block';updateStepUI();}
}
function updateStepUI(){
  document.querySelectorAll('.step-item').forEach(function(el){var s=parseInt(el.dataset.step);el.classList.remove('active','done');if(s===currentStep)el.classList.add('active');else if(s<currentStep)el.classList.add('done');});
  document.querySelectorAll('.step-line').forEach(function(el,i){el.classList.toggle('done',i<currentStep-1);});
  document.getElementById('prevStepBtn').style.display=currentStep>1?'inline-flex':'none';
  document.getElementById('nextStepBtn').innerHTML=currentStep===4?'<i class="fas fa-check"></i> Daftarkan Pasien':'Selanjutnya <i class="fas fa-arrow-right"></i>';
}
function validateStep(step){
  var fields=[];
  if(step===1)fields=[['regNama','Nama'],['regNIK','NIK'],['regTglLahir','Tanggal Lahir'],['regJK','Jenis Kelamin']];
  if(step===2)fields=[['regPendidikan','Pendidikan'],['regNikah','Status Perkawinan'],['regPekerjaan','Pekerjaan']];
  if(step===3)fields=[['regAlamat','Alamat'],['regTelp','No. Telepon']];
  if(step===4)fields=[['regTglMasuk','Tanggal Masuk'],['regPoli','Poliklinik'],['regDokter','Dokter']];
  for(var i=0;i<fields.length;i++){var el=document.getElementById(fields[i][0]);if(!el.value.trim()){el.focus();el.style.borderColor='var(--danger)';setTimeout(function(){el.style.borderColor='';},2000);showToast(fields[i][1]+' wajib diisi','error');return false;}}
  if(step===1&&document.getElementById('regNIK').value.length!==16){showToast('NIK harus 16 digit','error');return false;}
  return true;
}
async function submitRegistration(){
  var p={rm:document.getElementById('regRM').value,nama:document.getElementById('regNama').value.trim(),nik:document.getElementById('regNIK').value,tglLahir:document.getElementById('regTglLahir').value,jk:document.getElementById('regJK').value,pendidikan:document.getElementById('regPendidikan').value,nikah:document.getElementById('regNikah').value,pekerjaan:document.getElementById('regPekerjaan').value.trim(),alamat:document.getElementById('regAlamat').value.trim(),telp:document.getElementById('regTelp').value,tglMasuk:document.getElementById('regTglMasuk').value,tglKeluar:document.getElementById('regTglKeluar').value,poli:document.getElementById('regPoli').value,dokter:document.getElementById('regDokter').value,bayar:document.getElementById('regBayar').value||'Umum/Pribadi',ruang:document.getElementById('regRuang').value.trim(),status:'Draft'};
  try {
    let res = await fetch('api/api.php?resource=patients', { method: 'POST', body: JSON.stringify(p), headers: { 'Content-Type': 'application/json' } });
    let data = await res.json();
    if(res.ok && data.success) {
      patients.push(p);addActivity('Pendaftaran pasien baru: '+p.nama+' ('+p.rm+')','var(--success)');saveData();showToast('Pasien '+p.nama+' berhasil didaftarkan','success');resetRegForm();document.getElementById('regRM').value=generateRM();
    } else { showToast(data.message || 'Gagal mendaftar pasien','error'); }
  } catch (err) { showToast('Terjadi kesalahan koneksi', 'error'); }
}
function resetRegForm(){
  ['regNama','regNIK','regTglLahir','regJK','regPendidikan','regNikah','regPekerjaan','regAlamat','regTelp','regTglMasuk','regTglKeluar','regPoli','regDokter','regBayar','regRuang'].forEach(function(id){var el=document.getElementById(id);if(el.tagName==='SELECT')el.selectedIndex=0;else el.value='';});
  currentStep=1;document.querySelectorAll('[id^="stepContent"]').forEach(function(el,i){el.style.display=i===0?'block':'none';});updateStepUI();
}

/* ============================================================
   DATA PASIEN TABLE (AKSI RAPI)
   ============================================================ */
function loadPasienTable(){
  var search=(document.getElementById('searchPasien').value||'').toLowerCase(),status=document.getElementById('filterStatus').value;
  var filtered=patients.filter(function(p){var ms=!search||p.nama.toLowerCase().includes(search)||p.rm.toLowerCase().includes(search);var mst=!status||p.status===status;return ms&&mst;});
  var tbody=document.getElementById('tblPasien');
  if(!filtered.length){tbody.innerHTML='<tr><td colspan="8" class="text-center text-muted py-4" style="font-size:13px">Tidak ada data ditemukan</td></tr>';}
  else{tbody.innerHTML=filtered.map(function(p){return '<tr><td><strong>'+p.rm+'</strong></td><td>'+p.nama+'</td><td>'+formatDate(p.tglLahir)+'</td><td>'+p.jk+'</td><td>'+p.poli+'</td><td style="font-size:12px;max-width:160px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="'+p.dokter+'">'+p.dokter+'</td><td>'+getBadge(p.status)+'</td><td class="col-aksi text-center"><div class="aksi-cell justify-content-center">'+aksiBtn('primary','fa-file-medical','Buat/Edit Resume',"editResume('"+p.rm+"')")+aksiBtn('danger','fa-trash-alt','Hapus Pasien',"deletePatient('"+p.rm+"')")+'</div></td></tr>';}).join('');}
  document.getElementById('pasienInfo').textContent='Menampilkan '+filtered.length+' dari '+patients.length+' data';
}
function aksiBtn(color,icon,tip,onclick){
  return '<button class="aksi-btn '+color+'" data-tip="'+tip+'" onclick="'+onclick+'"><i class="fas '+icon+'"></i></button>';
}
function deletePatient(rm){
  var p=patients.find(function(x){return x.rm===rm;});if(!p)return;
  showConfirm('Hapus Pasien','Hapus data pasien '+p.nama+'?', async function(){
    try {
      let res = await fetch('api/api.php?resource=patients&rm=' + rm, { method: 'DELETE' });
      let data = await res.json();
      if(res.ok && data.success) {
        patients=patients.filter(function(x){return x.rm!==rm;});resumes=resumes.filter(function(x){return x.rm!==rm;});addActivity('Menghapus data pasien: '+p.nama,'var(--danger)');saveData();loadPasienTable();showToast('Data pasien berhasil dihapus','success');
      } else { showToast(data.message || 'Gagal menghapus pasien', 'error'); }
    } catch (err) { showToast('Terjadi kesalahan koneksi', 'error'); }
  });
}

/* ============================================================
   RESUME LIST (AKSI RAPI)
   ============================================================ */
function loadResumeList(){
  var search=(document.getElementById('resumeSearch').value||'').toLowerCase(),status=document.getElementById('resumeFilterStatus').value;
  var data=resumes.filter(function(r){var p=patients.find(function(x){return x.rm===r.rm;});var nama=p?p.nama:'';return(!search||r.rm.toLowerCase().includes(search)||nama.toLowerCase().includes(search))&&(!status||r.status===status);});
  var tbody=document.getElementById('tblResume');
  if(!data.length){tbody.innerHTML='<tr><td colspan="8" class="text-center text-muted py-4" style="font-size:13px">Tidak ada resume ditemukan</td></tr>';}
  else{tbody.innerHTML=data.map(function(r){var p=patients.find(function(x){return x.rm===r.rm;});return '<tr><td><strong>'+r.rm+'</strong></td><td>'+(p?p.nama:'-')+'</td><td>'+formatDate(r.tglMasuk)+'</td><td>'+(r.tglKeluar?formatDate(r.tglKeluar):'-')+'</td><td style="max-width:180px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+(r.diagUtama||'-')+'</td><td style="font-size:12px">'+(r.dpjp||'-')+'</td><td>'+getBadge(r.status)+'</td><td class="col-aksi text-center"><div class="aksi-cell justify-content-center">'+aksiBtn('primary','fa-edit','Edit Resume',"editResume('"+r.rm+"')")+aksiBtn('purple','fa-print','Cetak Resume',"printResumeDirect('"+r.rm+"')")+'</div></td></tr>';}).join('');}
}

/* ============================================================
   EDIT RESUME
   ============================================================ */
function editResume(rm){
  var p=patients.find(function(x){return x.rm===rm;});if(!p){showToast('Data pasien tidak ditemukan','error');return;}
  currentEditRM=rm;
  document.getElementById('resRM').value=p.rm;document.getElementById('resNama').value=p.nama;document.getElementById('resTglLahir').value=formatDate(p.tglLahir);document.getElementById('resJK').value=p.jk;document.getElementById('resAlamat').value=p.alamat;document.getElementById('resBayar').value=p.bayar;
  var r=resumes.find(function(x){return x.rm===rm;});
  if(r){
    document.getElementById('resTglMasuk').value=r.tglMasuk||p.tglMasuk;document.getElementById('resTglKeluar').value=r.tglKeluar||p.tglKeluar;document.getElementById('resRuang').value=r.ruang||p.ruang;
    setSelectValue('resDPJP',r.dpjp||p.dokter);document.getElementById('resRawatBersama').value=r.rawatBersama||'Tidak';setSelectValue('resCaraMasuk',r.caraMasuk);
    document.getElementById('resDiagMasuk1').value=(r.diagMasuk&&r.diagMasuk[0])||'';document.getElementById('resDiagMasuk2').value=(r.diagMasuk&&r.diagMasuk[1])||'';document.getElementById('resDiagMasuk3').value=(r.diagMasuk&&r.diagMasuk[2])||'';
    document.getElementById('resRiwayat').value=r.riwayat||'';document.getElementById('resFisik').value=r.fisik||'';
    document.getElementById('resTD').value=r.td||'';document.getElementById('resNadi').value=r.nadi||'';document.getElementById('resSuhu').value=r.suhu||'';document.getElementById('resRR').value=r.rr||'';document.getElementById('resSpO2').value=r.spo2||'';
    document.getElementById('resLab').value=r.lab||'';document.getElementById('resPenunjang').value=r.penunjang||'';
    document.getElementById('resDiagUtama').value=r.diagUtama||'';document.getElementById('resDiagUtamaICD').value=r.diagUtamaICD||'';
    document.getElementById('resPengobatan').value=r.pengobatan||'';
    setRadioValue('kondisiPulang',r.kondisiPulang);setRadioValue('caraPulang',r.caraPulang);
    document.getElementById('resKondisiPulang').value=r.kondisiPulangDesc||'';document.getElementById('resKontrol').value=r.kontrol||'';document.getElementById('resTindakLanjut').value=r.tindakLanjut||'';
    document.getElementById('resSIP').value=r.sip||'';document.getElementById('resNamaDPJP').value=r.namaDPJP||'';
    diagSekunderCount=0;document.getElementById('diagSekunderContainer').innerHTML='';if(r.diagSekunder)r.diagSekunder.forEach(function(d){addDiagSekunder(d.nama,d.icd);});
    tindakanCount=0;document.getElementById('tindakanContainer').innerHTML='';if(r.tindakan)r.tindakan.forEach(function(t){addTindakan(t.nama,t.icd);});
    document.getElementById('resInfoStatus').textContent=r.status;document.getElementById('resInfoCreated').textContent=r.created||'-';document.getElementById('resInfoModified').textContent=r.modified||'-';document.getElementById('resInfoSig').textContent=r.hasSignature?'Sudah':'Belum';
    clearSignature();sigPad.hasData=!!r.hasSignature;updateSigStatus();document.getElementById('qrCode').innerHTML='';
  } else {
    ['resTglMasuk','resTglKeluar','resRuang','resDiagMasuk1','resDiagMasuk2','resDiagMasuk3','resRiwayat','resFisik','resTD','resNadi','resSuhu','resRR','resSpO2','resLab','resPenunjang','resDiagUtama','resDiagUtamaICD','resPengobatan','resKondisiPulang','resKontrol','resTindakLanjut','resSIP','resNamaDPJP'].forEach(function(id){document.getElementById(id).value='';});
    setSelectValue('resDPJP',p.dokter);document.getElementById('resRawatBersama').value='Tidak';setSelectValue('resCaraMasuk','');
    document.querySelectorAll('input[name="kondisiPulang"]').forEach(function(r){r.checked=false;});document.querySelectorAll('input[name="caraPulang"]').forEach(function(r){r.checked=false;});
    diagSekunderCount=0;document.getElementById('diagSekunderContainer').innerHTML='';tindakanCount=0;document.getElementById('tindakanContainer').innerHTML='';
    document.getElementById('resInfoStatus').textContent='Draft';document.getElementById('resInfoCreated').textContent='-';document.getElementById('resInfoModified').textContent='-';document.getElementById('resInfoSig').textContent='Belum';
    clearSignature();document.getElementById('qrCode').innerHTML='';
  }
  hitungLamaRawat();document.getElementById('editResumeTitle').textContent='Resume Medis - '+p.nama;navigateTo('edit-resume');
}
function autoFillSIP(){var dpjp=document.getElementById('resDPJP').value;document.getElementById('resNamaDPJP').value=dpjp;var doc=doctors.find(function(d){return d.name===dpjp;});document.getElementById('resSIP').value=doc?doc.sip:'';}
function hitungLamaRawat(){var m=document.getElementById('resTglMasuk').value,k=document.getElementById('resTglKeluar').value;if(m&&k){var diff=Math.ceil((new Date(k)-new Date(m))/(1000*60*60*24));document.getElementById('resLamaRawat').value=diff>0?diff+' hari':'-';}else{document.getElementById('resLamaRawat').value='-';}}

async function saveResume(status){
  if(!currentEditRM)return;var r=resumes.find(function(x){return x.rm===currentEditRM;});
  var now=new Date(),ts=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0')+'-'+String(now.getDate()).padStart(2,'0')+' '+String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0');
  var data={rm:currentEditRM,tglMasuk:document.getElementById('resTglMasuk').value,tglKeluar:document.getElementById('resTglKeluar').value,ruang:document.getElementById('resRuang').value,dpjp:document.getElementById('resDPJP').value,rawatBersama:document.getElementById('resRawatBersama').value,caraMasuk:document.getElementById('resCaraMasuk').value,bayar:document.getElementById('resBayar').value,diagMasuk:[document.getElementById('resDiagMasuk1').value,document.getElementById('resDiagMasuk2').value,document.getElementById('resDiagMasuk3').value].filter(function(x){return x;}),riwayat:document.getElementById('resRiwayat').value,fisik:document.getElementById('resFisik').value,td:document.getElementById('resTD').value,nadi:document.getElementById('resNadi').value,suhu:document.getElementById('resSuhu').value,rr:document.getElementById('resRR').value,spo2:document.getElementById('resSpO2').value,lab:document.getElementById('resLab').value,penunjang:document.getElementById('resPenunjang').value,diagUtama:document.getElementById('resDiagUtama').value,diagUtamaICD:document.getElementById('resDiagUtamaICD').value,diagSekunder:getDiagSekunderData(),tindakan:getTindakanData(),pengobatan:document.getElementById('resPengobatan').value,kondisiPulang:getRadioValue('kondisiPulang'),caraPulang:getRadioValue('caraPulang'),kondisiPulangDesc:document.getElementById('resKondisiPulang').value,kontrol:document.getElementById('resKontrol').value,tindakLanjut:document.getElementById('resTindakLanjut').value,sip:document.getElementById('resSIP').value,namaDPJP:document.getElementById('resNamaDPJP').value,hasSignature:sigPad.hasData,status:status,created:r?r.created:ts,modified:ts};
  try {
    let res = await fetch('api/api.php?resource=resumes', { method: 'POST', body: JSON.stringify(data), headers: { 'Content-Type': 'application/json' } });
    let resData = await res.json();
    if(res.ok && resData.success) {
      if(r){var idx=resumes.indexOf(r);resumes[idx]=data;}else{resumes.push(data);}
      var p=patients.find(function(x){return x.rm===currentEditRM;});if(p)p.status=status;
      addActivity('Resume '+currentEditRM+' disimpan sebagai '+status,'var(--primary)');saveData();
      document.getElementById('resInfoStatus').textContent=status;document.getElementById('resInfoModified').textContent=ts;showToast('Resume berhasil disimpan sebagai '+status,'success');
    } else { showToast(resData.message || 'Gagal menyimpan resume','error'); }
  } catch (err) { showToast('Terjadi kesalahan koneksi', 'error'); }
}
function submitForVerification(){saveResume('Menunggu Verifikasi');showToast('Resume diajukan untuk verifikasi','success');}

/* ============================================================
   DIAGNOSA SEKUNDER & TINDAKAN (DYNAMIC)
   ============================================================ */
function addDiagSekunder(nama,icd){
  diagSekunderCount++;var idx=diagSekunderCount;var div=document.createElement('div');div.className='dynamic-row';div.id='diagSek-'+idx;
  div.innerHTML='<span style="padding-top:9px;font-weight:600;min-width:20px;font-size:13px">'+(idx+1)+'.</span><div style="flex:1"><input type="text" class="form-control" id="diagSek-'+idx+'-nama" placeholder="Diagnosa sekunder" value="'+(nama||'')+'"></div><div style="width:160px"><div class="icd-input-wrap"><input type="text" class="form-control" id="diagSek-'+idx+'-icd" placeholder="Kode ICD" value="'+(icd||'')+'" readonly><button class="icd-search-btn" type="button" onclick="openICDModal(\'icd10\',\'diagSek-'+idx+'-icd\',\'diagSek-'+idx+'-nama\')"><i class="fas fa-search"></i></button></div></div><button class="btn-remove-row" type="button" onclick="removeDiagSekunder('+idx+')"><i class="fas fa-times"></i></button>';
  document.getElementById('diagSekunderContainer').appendChild(div);
}
function removeDiagSekunder(idx){var el=document.getElementById('diagSek-'+idx);if(el)el.remove();}
function getDiagSekunderData(){var rows=document.getElementById('diagSekunderContainer').children,data=[];for(var i=0;i<rows.length;i++){var n=document.getElementById('diagSek-'+rows[i].id.split('-')[1]+'-nama'),c=document.getElementById('diagSek-'+rows[i].id.split('-')[1]+'-icd');if(n&&n.value.trim())data.push({nama:n.value.trim(),icd:c?c.value.trim():''});}return data;}
function addTindakan(nama,icd){
  tindakanCount++;var idx=tindakanCount;var div=document.createElement('div');div.className='dynamic-row';div.id='tindakan-'+idx;
  div.innerHTML='<div style="flex:1"><input type="text" class="form-control" id="tindakan-'+idx+'-nama" placeholder="Nama prosedur/operasi" value="'+(nama||'')+'"></div><div style="width:160px"><div class="icd-input-wrap"><input type="text" class="form-control" id="tindakan-'+idx+'-icd" placeholder="Kode ICD-9" value="'+(icd||'')+'" readonly><button class="icd-search-btn" type="button" onclick="openICDModal(\'icd9\',\'tindakan-'+idx+'-icd\',\'tindakan-'+idx+'-nama\')"><i class="fas fa-search"></i></button></div></div><button class="btn-remove-row" type="button" onclick="removeTindakan('+idx+')"><i class="fas fa-times"></i></button>';
  document.getElementById('tindakanContainer').appendChild(div);
}
function removeTindakan(idx){var el=document.getElementById('tindakan-'+idx);if(el)el.remove();}
function getTindakanData(){var rows=document.getElementById('tindakanContainer').children,data=[];for(var i=0;i<rows.length;i++){var n=document.getElementById('tindakan-'+rows[i].id.split('-')[1]+'-nama'),c=document.getElementById('tindakan-'+rows[i].id.split('-')[1]+'-icd');if(n&&n.value.trim())data.push({nama:n.value.trim(),icd:c?c.value.trim():''});}return data;}

/* ============================================================
   ICD MODAL
   ============================================================ */
function openICDModal(tab,codeField,nameField){icdTarget={codeField:codeField,nameField:nameField,tab:tab};switchICDTab(tab);document.getElementById('icdSearchInput').value='';document.getElementById('icdModal').classList.add('show');searchICD();}
function closeICDModal(){document.getElementById('icdModal').classList.remove('show');}
function switchICDTab(tab){icdTarget.tab=tab;document.querySelectorAll('.icd-modal-tab').forEach(function(t){t.classList.toggle('active',t.dataset.tab===tab);});searchICD();}
function searchICD(){
  var q=(document.getElementById('icdSearchInput').value||'').toLowerCase(),data=icdTarget.tab==='icd10'?ICD10_DATA:ICD9_DATA;
  var filtered=data.filter(function(d){return!q||d.code.toLowerCase().includes(q)||d.name.toLowerCase().includes(q);});
  var body=document.getElementById('icdModalBody');
  if(!filtered.length){body.innerHTML='<div class="icd-empty"><i class="fas fa-search" style="font-size:32px;display:block;margin-bottom:12px"></i>Tidak ada hasil</div>';}
  else{var mx=Math.min(filtered.length,50);body.innerHTML='<table class="icd-table"><thead><tr><th>Kode</th><th>Deskripsi</th></tr></thead><tbody>'+filtered.slice(0,mx).map(function(d){return '<tr onclick="selectICD(\''+d.code+'\',\''+d.name.replace(/'/g,"\\'")+'\')"><td class="icd-code">'+d.code+'</td><td>'+d.name+'</td></tr>';}).join('')+'</tbody></table>';}
  document.getElementById('icdResultCount').textContent=filtered.length+' hasil'+(filtered.length>50?' (50 pertama)':'');
}
function selectICD(code,name){var c=document.getElementById(icdTarget.codeField),n=document.getElementById(icdTarget.nameField);if(c)c.value=code;if(n)n.value=name;closeICDModal();showToast('Kode '+code+' dipilih','success');}

/* ============================================================
   TANDA TANGAN DIGITAL
   ============================================================ */
function setupSignature(){
  var canvas=document.getElementById('sigCanvas'),ctx=canvas.getContext('2d'),wrap=document.getElementById('sigWrap');
  function getPos(e){var rect=canvas.getBoundingClientRect(),sx=canvas.width/rect.width,sy=canvas.height/rect.height;if(e.touches)return{x:(e.touches[0].clientX-rect.left)*sx,y:(e.touches[0].clientY-rect.top)*sy};return{x:(e.clientX-rect.left)*sx,y:(e.clientY-rect.top)*sy};}
  function startDraw(e){e.preventDefault();sigPad.drawing=true;wrap.classList.add('drawing');var pos=getPos(e);ctx.beginPath();ctx.moveTo(pos.x,pos.y);}
  function draw(e){if(!sigPad.drawing)return;e.preventDefault();var pos=getPos(e);ctx.lineWidth=2.5;ctx.lineCap='round';ctx.strokeStyle='#0F4C81';ctx.lineTo(pos.x,pos.y);ctx.stroke();sigPad.hasData=true;document.getElementById('sigPlaceholder').classList.add('hidden');}
  function endDraw(){sigPad.drawing=false;wrap.classList.remove('drawing');updateSigStatus();}
  canvas.addEventListener('mousedown',startDraw);canvas.addEventListener('mousemove',draw);canvas.addEventListener('mouseup',endDraw);canvas.addEventListener('mouseleave',endDraw);
  canvas.addEventListener('touchstart',startDraw,{passive:false});canvas.addEventListener('touchmove',draw,{passive:false});canvas.addEventListener('touchend',endDraw);
}
function clearSignature(){var c=document.getElementById('sigCanvas');c.getContext('2d').clearRect(0,0,c.width,c.height);sigPad.hasData=false;document.getElementById('sigPlaceholder').classList.remove('hidden');updateSigStatus();}
function updateSigStatus(){var el=document.getElementById('sigStatus');el.textContent=sigPad.hasData?'Sudah ditandatangani':'Belum ditandatangani';el.style.color=sigPad.hasData?'var(--success)':'var(--gray-400)';}

/* ============================================================
   QR CODE
   ============================================================ */
function generateQR(){
  if(!currentEditRM){showToast('Buka resume terlebih dahulu','error');return;}
  var r=resumes.find(function(x){return x.rm===currentEditRM;});if(!r){showToast('Simpan resume terlebih dahulu','warning');return;}
  document.getElementById('qrCode').innerHTML='';
  new QRCode(document.getElementById('qrCode'),{text:JSON.stringify({rm:r.rm,dpjp:r.dpjp,sip:r.sip,diag:r.diagUtama,icd:r.diagUtamaICD,sig:r.hasSignature,ts:r.modified,app:'E-Resume RS v2.0'}),width:180,height:180,colorDark:'#0F4C81',colorLight:'#FFFFFF',correctLevel:QRCode.CorrectLevel.M});
  showToast('QR Code berhasil digenerate','success');
}

/* ============================================================
   CETAK RESUME - FORMAT SESUAI TEMPLATE DOKUMEN
   ============================================================ */
function printResume(){buildAndPrint(currentEditRM);}
function printResumeDirect(rm){buildAndPrint(rm);}

function buildAndPrint(rm){
  if(!rm){showToast('Tidak ada resume untuk dicetak','error');return;}
  var p=patients.find(function(x){return x.rm===rm;});if(!p){showToast('Data pasien tidak ditemukan','error');return;}
  var r=resumes.find(function(x){return x.rm===rm;});
  if(!r){showToast('Resume belum dibuat. Buat resume terlebih dahulu.','warning');return;}

  // Ambil data tanda tangan sebagai gambar
  var sigCanvas=document.getElementById('sigCanvas');
  var sigImg='';
  if(r.hasSignature&&sigCanvas){sigImg=sigCanvas.toDataURL('image/png');}

  // Ambil QR code
  var qrEl=document.getElementById('qrCode');
  var qrImg='';
  if(qrEl){var qrCanvas=qrEl.querySelector('canvas');if(qrCanvas)qrImg=qrCanvas.toDataURL('image/png');var qrImgEl=qrEl.querySelector('img');if(qrImgEl)qrImg=qrImgEl.src;}
  if(!qrImg){
    // Generate QR sementara jika belum ada
    var tempDiv=document.createElement('div');
    new QRCode(tempDiv,{text:JSON.stringify({rm:r.rm,dpjp:r.dpjp,sip:r.sip,diag:r.diagUtama,icd:r.diagUtamaICD,sig:r.hasSignature,ts:r.modified,app:'E-Resume RS v2.0'}),width:140,height:140,colorDark:'#0F4C81',colorLight:'#FFFFFF',correctLevel:QRCode.CorrectLevel.M});
    setTimeout(function(){var c=tempDiv.querySelector('canvas');if(c)qrImg=c.toDataURL('image/png');},100);
  }

  // Hitung lama dirawat
  var lamaRawat='-';
  if(r.tglMasuk&&r.tglKeluar){var diff=Math.ceil((new Date(r.tglKeluar)-new Date(r.tglMasuk))/(1000*60*60*24));if(diff>0)lamaRawat=diff+' Hari';}

  // Format tanggal
  function fDate(d){if(!d)return'-';var p=d.split('-');return p[2]+'/'+p[1]+'/'+p[0];}

  // Helper checkbox
  function chk(val,field){return '<span class="print-checkbox'+(val===field?' checked':'')+'"></span> '+field;}

  // Ambil diagnosa sekunder (max 5)
  var ds=r.diagSekunder||[];
  var dsRows='';
  for(var i=0;i<5;i++){
    dsRows+='<tr class="print-empty-row"><td>'+(i+1)+'</td><td>'+(ds[i]?ds[i].nama:'')+'</td><td>'+(ds[i]?ds[i].icd:'')+'</td></tr>';
  }
  // Ambil tindakan (max 4)
  var tk=r.tindakan||[];
  var tkRows='';
  for(var i=0;i<4;i++){
    tkRows+='<tr class="print-empty-row"><td>'+(i+1)+'</td><td>'+(tk[i]?tk[i].nama:'')+'</td><td>'+(tk[i]?tk[i].icd:'')+'</td></tr>';
  }

  // Format tanggal untuk tanda tangan
  var tglKeluarStr=r.tglKeluar?fDate(r.tglKeluar):fDate(r.modified);
  var tglKeluarParts=tglKeluarStr.split('/');

  var html='<div class="print-resume" style="position:relative">'+
    '<div class="print-header">'+
      '<img src="'+LOGO_URL+'" alt="Logo UEU">'+
      '<h2>Resume Medis</h2>'+
      '<div class="print-ref">RI 02/2020/I</div>'+
    '</div>'+

    '<table class="print-identitas">'+
      '<tr><th>Nomor RM</th><td>'+r.rm+'</td><th>Tanggal Lahir</th><td>'+fDate(p.tglLahir)+'</td></tr>'+
      '<tr><th>Nama Pasien</th><td>'+p.nama+'</td><th>Jenis Kelamin</th><td><span class="print-checkbox'+(p.jk==='Laki-laki'?' checked':'')+'"></span> L &nbsp; <span class="print-checkbox'+(p.jk==='Perempuan'?' checked':'')+'"></span> P</td></tr>'+
      '<tr><th>Tanggal Masuk</th><td>'+fDate(r.tglMasuk)+'</td><th>Tanggal Keluar</th><td>'+fDate(r.tglKeluar)+'</td></tr>'+
      '<tr><th>Lama Dirawat</th><td>'+lamaRawat+'</td><th>Ruang Rawat</th><td>'+(r.ruang||'-')+'</td></tr>'+
      '<tr><th>DPJP Utama</th><td>'+(r.dpjp||'-')+'</td><th>Rawat Bersama</th><td><span class="print-checkbox'+(r.rawatBersama==='Ya'?' checked':'')+'"></span> Ya &nbsp; <span class="print-checkbox'+(r.rawatBersama==='Tidak'?' checked':'')+'"></span> Tidak</td></tr>'+
    '</table>'+

    '<div class="print-section-title">Diagnosa Masuk</div>'+
    '<table class="print-table"><tbody>'+
      '<tr><td style="width:30px;text-align:center">1.</td><td>'+(r.diagMasuk&&r.diagMasuk[0]||'')+'</td></tr>'+
      '<tr><td style="text-align:center">2.</td><td>'+(r.diagMasuk&&r.diagMasuk[1]||'')+'</td></tr>'+
      '<tr><td style="text-align:center">3.</td><td>'+(r.diagMasuk&&r.diagMasuk[2]||'')+'</td></tr>'+
    '</tbody></table>'+

    '<div class="print-section-title">Data Klinis</div>'+
    '<table class="print-table">'+
      '<tr><th>Ringkasan Riwayat Penyakit</th><td>'+(r.riwayat||'-')+'</td></tr>'+
      '<tr><th>Pemeriksaan Fisik</th><td>'+(r.fisik||'-')+'</td></tr>'+
      '<tr><th>TD / N / S / RR / Sat O2</th><td>'+(r.td||'-')+' / '+(r.nadi||'-')+' / '+(r.suhu||'-')+' / '+(r.rr||'-')+' / '+(r.spo2||'-')+'</td></tr>'+
      '<tr><th>Laboratorium</th><td>'+(r.lab||'-')+'</td></tr>'+
      '<tr><th>Penunjang Lain</th><td>'+(r.penunjang||'-')+'</td></tr>'+
    '</table>'+

    '<div class="print-section-title">Diagnosa Akhir</div>'+
    '<table class="print-table">'+
      '<tr><th>Diagnosa Utama</th><td>'+(r.diagUtama||'-')+'</td><th style="width:100px">Kode ICD</th><td style="width:100px">'+(r.diagUtamaICD||'-')+'</td></tr>'+
      '<tr><th>Diagnosa Sekunder</th><td colspan="3" style="padding:0"><table style="width:100%;border-collapse:collapse"><tbody>'+
        dsRows+
      '</tbody></table></td></tr>'+
    '</table>'+

    '<div class="print-section-title">Prosedur / Operasi</div>'+
    '<table class="print-table"><thead><tr><th style="width:30px">No</th><th>Prosedur</th><th style="width:100px">Kode ICD</th></tr></thead><tbody>'+
      tkRows+
    '</tbody></table>'+

    '<div class="print-section-title">Pengobatan Selama Dirawat</div>'+
    '<table class="print-table"><tr><td style="min-height:40px">'+(r.pengobatan||'-')+'</td></tr></table>'+

    '<div class="print-section-title">Kondisi & Cara Pulang</div>'+
    '<table class="print-table">'+
      '<tr><th>Kondisi Pulang</th><td>'+chk(r.kondisiPulang,'Diijinkan Pulang')+' &nbsp; '+chk(r.kondisiPulang,'Dirujuk')+' &nbsp; '+chk(r.kondisiPulang,'Atas Permintaan Sendiri')+' &nbsp; '+chk(r.kondisiPulang,'Meninggal')+' &nbsp; '+chk(r.kondisiPulang,'Melarikan Diri')+'</td></tr>'+
      '<tr><th>Instruksi Pulang</th><td>'+(r.kondisiPulangDesc||'-')+'</td></tr>'+
    '</table>'+

    '<div class="print-sig-area">'+
      '<div class="print-sig-box">'+
        '<div style="font-size:10pt;margin-bottom:4px">Tanda Tangan DPJP</div>'+
        (sigImg?'<img src="'+sigImg+'" style="max-height:70px;margin:10px 0">':'')+
        '<div class="sig-line"></div>'+
        '<div class="sig-name">'+(r.namaDPJP||r.dpjp||'-')+'</div>'+
        '<div class="sig-sip">SIP: '+(r.sip||'-')+'</div>'+
      '</div>'+
      '<div style="text-align:center;min-width:200px">'+
        '<div style="font-size:10pt;margin-bottom:4px">Kontrol Ulang</div>'+
        '<div style="font-size:14pt;font-weight:bold;margin:10px 0">'+(r.kontrol?fDate(r.kontrol):'-')+'</div>'+
        '<div style="font-size:9.5pt;color:#333">Tindak Lanjut:</div>'+
        '<div style="font-size:10pt;text-align:left;max-width:200px;margin-top:4px">'+(r.tindakLanjut||'-')+'</div>'+
      '</div>'+
    '</div>'+

    (qrImg?'<div class="print-qr"><img src="'+qrImg+'" alt="QR"><div class="print-qr-label">Scan untuk validasi</div></div>':'')+

    '<div class="print-footer">Dicetak pada: '+new Date().toLocaleString('id-ID')+' | E-Resume RS v2.0 - Universitas Esa Unggul</div>'+
  '</div>';

  document.getElementById('printArea').innerHTML=html;
  showToast('Menyiapkan cetak...','success');
  setTimeout(function(){window.print();},400);
}

/* ============================================================
   VALIDASI QR
   ============================================================ */
function validateQR(){
  var input=document.getElementById('validInput').value.trim();if(!input){showToast('Masukkan No. Resume','error');return;}
  var r=resumes.find(function(x){return x.rm===input;});
  var icon=document.getElementById('validIcon'),iconI=document.getElementById('validIconI'),title=document.getElementById('validTitle'),desc=document.getElementById('validDesc'),result=document.getElementById('validResult');
  if(!r){icon.style.display='flex';icon.className='v-icon invalid';iconI.className='fas fa-times';title.textContent='Tidak Valid';desc.textContent='Resume "'+input+'" tidak ditemukan.';result.style.display='none';return;}
  var p=patients.find(function(x){return x.rm===r.rm;});var isValid=r.hasSignature&&r.status==='Lengkap';
  icon.style.display='flex';icon.className='v-icon '+(isValid?'valid':'invalid');iconI.className=isValid?'fas fa-check':'fas fa-exclamation-triangle';
  title.textContent=isValid?'Dokumen Valid':'Dokumen Tidak Valid';desc.textContent=isValid?'Tanda tangan digital terverifikasi.':'TTD belum ada atau resume belum Lengkap.';
  result.style.display='block';
  result.innerHTML='<div class="vi-row"><span class="vi-label">No. RM</span><span class="vi-value">'+r.rm+'</span></div><div class="vi-row"><span class="vi-label">Nama</span><span class="vi-value">'+(p?p.nama:'-')+'</span></div><div class="vi-row"><span class="vi-label">DPJP</span><span class="vi-value">'+r.dpjp+'</span></div><div class="vi-row"><span class="vi-label">SIP</span><span class="vi-value">'+(r.sip||'-')+'</span></div><div class="vi-row"><span class="vi-label">Diagnosis</span><span class="vi-value">'+r.diagUtama+' ('+r.diagUtamaICD+')</span></div><div class="vi-row"><span class="vi-label">Status</span><span class="vi-value">'+r.status+'</span></div><div class="vi-row"><span class="vi-label">TTD</span><span class="vi-value" style="color:'+(r.hasSignature?'var(--success)':'var(--danger)')+'">'+(r.hasSignature?'Tersedia':'Tidak ada')+'</span></div><div class="vi-row"><span class="vi-label">Diubah</span><span class="vi-value">'+r.modified+'</span></div>';
}

/* ============================================================
   DASHBOARD & CHARTS
   ============================================================ */
function updateDashboard(){
  document.getElementById('statTotal').textContent=patients.length;
  document.getElementById('statResume').textContent=resumes.length;
  // Hitung status berdasarkan DATA PASIEN (bukan resume)
  document.getElementById('statLengkap').textContent=patients.filter(function(p){return p.status==='Lengkap';}).length;
  document.getElementById('statBelum').textContent=patients.filter(function(p){return p.status==='Draft';}).length;
  document.getElementById('statWaiting').textContent=patients.filter(function(p){return p.status==='Menunggu Verifikasi';}).length;
  initDashboardCharts();loadActivities();
}
function initDashboardCharts(){
  Object.keys(chartInstances).forEach(function(k){if(chartInstances[k])chartInstances[k].destroy();});
  var diagCount={};resumes.forEach(function(r){if(r.diagUtama){var k=r.diagUtama+(r.diagUtamaICD?' ('+r.diagUtamaICD+')':'');diagCount[k]=(diagCount[k]||0)+1;}});
  var ds=Object.entries(diagCount).sort(function(a,b){return b[1]-a[1];}).slice(0,10);
  chartInstances.diagnosis=new Chart(document.getElementById('chartDiagnosis'),{type:'bar',data:{labels:ds.map(function(d){return d[0].length>30?d[0].substring(0,30)+'...':d[0];}),datasets:[{label:'Jumlah',data:ds.map(function(d){return d[1];}),backgroundColor:'rgba(15,76,129,0.75)',borderRadius:6,barThickness:28}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{y:{beginAtZero:true,ticks:{stepSize:1}},x:{ticks:{font:{size:10}}}}}});
  // Donut chart: Status berdasarkan DATA PASIEN
  var sc={Lengkap:0,Draft:0,'Menunggu Verifikasi':0};
  patients.forEach(function(p){if(sc.hasOwnProperty(p.status))sc[p.status]++;});
  chartInstances.kelengkapan=new Chart(document.getElementById('chartKelengkapan'),{type:'doughnut',data:{labels:Object.keys(sc),datasets:[{data:Object.values(sc),backgroundColor:['#16A34A','#D97706','#2563EB'],borderWidth:0,hoverOffset:8}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'bottom',labels:{padding:16,usePointStyle:true,pointStyleWidth:10,font:{size:12}}}},cutout:'65%'}});
  // Chart bulanan: gunakan tahun dinamis (tahun terbanyak pasien)
  var months=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'],md=new Array(12).fill(0);
  var currentYear=new Date().getFullYear();
  patients.forEach(function(p){if(p.tglMasuk){var d=new Date(p.tglMasuk);md[d.getMonth()]++;}});
  chartInstances.bulanan=new Chart(document.getElementById('chartBulanan'),{type:'line',data:{labels:months,datasets:[{label:'Pasien Baru',data:md,borderColor:'#0F4C81',backgroundColor:'rgba(15,76,129,0.1)',fill:true,tension:0.4,pointBackgroundColor:'#0F4C81',pointRadius:5,pointHoverRadius:7}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{y:{beginAtZero:true,ticks:{stepSize:1}},x:{grid:{display:false}}}}});
}

function initLaporanCharts(){
  if(chartInstances.poli)chartInstances.poli.destroy();if(chartInstances.bayar)chartInstances.bayar.destroy();
  var pc={};patients.forEach(function(p){pc[p.poli]=(pc[p.poli]||0)+1;});var pl=Object.keys(pc),clr=['#0F4C81','#1A6BB5','#F97316','#16A34A','#D97706','#8B5CF6','#EC4899'];
  chartInstances.poli=new Chart(document.getElementById('chartPoli'),{type:'bar',data:{labels:pl,datasets:[{label:'Jumlah',data:pl.map(function(k){return pc[k];}),backgroundColor:clr.slice(0,pl.length),borderRadius:6,barThickness:36}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{y:{beginAtZero:true,ticks:{stepSize:1}}}}});
  var bc={};patients.forEach(function(p){bc[p.bayar]=(bc[p.bayar]||0)+1;});
  chartInstances.bayar=new Chart(document.getElementById('chartBayar'),{type:'pie',data:{labels:Object.keys(bc),datasets:[{data:Object.values(bc),backgroundColor:['#0F4C81','#F97316','#16A34A'],borderWidth:0,hoverOffset:8}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'bottom',labels:{padding:16,usePointStyle:true,pointStyleWidth:10,font:{size:12}}}}}});
}

/* ============================================================
   AKTIVITAS
   ============================================================ */
function addActivity(text,color){activities.unshift({text:text,color:color||'var(--primary)',time:new Date().toISOString()});if(activities.length>50)activities=activities.slice(0,50);}
function loadActivities(){
  var el=document.getElementById('activityList');
  if(!activities.length){el.innerHTML='<div class="text-center text-muted py-4" style="font-size:13px">Belum ada aktivitas</div>';return;}
  el.innerHTML=activities.slice(0,15).map(function(a){var d=new Date(a.time);return '<div class="activity-item"><div class="activity-dot" style="background:'+a.color+'"></div><div><div class="activity-text">'+a.text+'</div><div class="activity-time">'+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')+' '+d.getDate()+'/'+(d.getMonth()+1)+'/'+d.getFullYear()+'</div></div></div>';}).join('');
}

/* ============================================================
   REKAP RESUME (AKSI RAPI)
   ============================================================ */
function loadRekap(){
  var dari=document.getElementById('rekapDari').value,sampai=document.getElementById('rekapSampai').value,poli=document.getElementById('rekapPoli').value;
  var filtered=resumes.filter(function(r){var p=patients.find(function(x){return x.rm===r.rm;});return(!dari||r.tglMasuk>=dari)&&(!sampai||r.tglMasuk<=sampai)&&(!poli||(p&&p.poli===poli));});
  var tbody=document.getElementById('tblRekap');
  if(!filtered.length){tbody.innerHTML='<tr><td colspan="10" class="text-center text-muted py-4" style="font-size:13px">Tidak ada data</td></tr>';}
  else{tbody.innerHTML=filtered.map(function(r,i){var p=patients.find(function(x){return x.rm===r.rm;});return '<tr><td>'+(i+1)+'</td><td><strong>'+r.rm+'</strong></td><td>'+(p?p.nama:'-')+'</td><td>'+formatDate(r.tglMasuk)+'</td><td>'+(p?p.poli:'-')+'</td><td style="max-width:160px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+(r.diagUtama||'-')+'</td><td>'+(r.diagUtamaICD||'-')+'</td><td style="font-size:12px">'+(r.dpjp||'-')+'</td><td>'+getBadge(r.status)+'</td><td class="col-aksi text-center"><div class="aksi-cell justify-content-center">'+aksiBtn('primary','fa-edit','Edit',"editResume('"+r.rm+"')")+aksiBtn('purple','fa-print','Cetak',"printResumeDirect('"+r.rm+"')")+'</div></td></tr>';}).join('');}
  document.getElementById('rekapInfo').textContent=filtered.length+' data ditemukan';
}

/* ============================================================
   VERIFIKASI (AKSI RAPI)
   ============================================================ */
function loadVerifikasi(){
  // Filter dari PASIEN yang statusnya "Menunggu Verifikasi"
  var waiting=patients.filter(function(p){return p.status==='Menunggu Verifikasi';});
  var tbody=document.getElementById('tblVerifikasi');
  if(!waiting.length){tbody.innerHTML='<tr><td colspan="7" class="text-center text-muted py-4" style="font-size:13px">Tidak ada resume menunggu verifikasi</td></tr>';return;}
  tbody.innerHTML=waiting.map(function(p){
    var r=resumes.find(function(x){return x.rm===p.rm;});
    var tglMasuk=r?formatDate(r.tglMasuk):formatDate(p.tglMasuk);
    var diagUtama=r?(r.diagUtama||'-'):'-';
    var dpjp=r?(r.dpjp||p.dokter||'-'):(p.dokter||'-');
    var hasTTD=r?r.hasSignature:false;
    return '<tr><td><strong>'+p.rm+'</strong></td><td>'+p.nama+'</td><td>'+tglMasuk+'</td><td style="max-width:180px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+diagUtama+'</td><td style="font-size:12px">'+dpjp+'</td><td><span class="badge-status '+(hasTTD?'badge-lengkap':'badge-belum')+'">'+(hasTTD?'Ada':'Tidak')+'</span></td><td class="col-aksi text-center"><div class="aksi-cell justify-content-center">'+aksiBtn('success','fa-check','Verifikasi',"verifyResume('"+p.rm+"')")+aksiBtn('primary','fa-edit','Edit Resume',"editResume('"+p.rm+"')")+aksiBtn('purple','fa-print','Cetak',"printResumeDirect('"+p.rm+"')")+'</div></td></tr>';
  }).join('');
}
function verifyResume(rm){
  var p=patients.find(function(x){return x.rm===rm;});if(!p)return;
  showConfirm('Verifikasi Resume','Verifikasi dan tandai pasien '+p.nama+' sebagai Lengkap?', async function(){
    try {
      p.status='Lengkap';
      var r=resumes.find(function(x){return x.rm===rm;});
      if(r) r.status='Lengkap';
      // Update ke database via API
      let res = await fetch('api/api.php?resource=patients', { method: 'PUT', body: JSON.stringify(Object.assign({},p,{tglLahir:p.tglLahir,tglMasuk:p.tglMasuk,tglKeluar:p.tglKeluar})), headers: { 'Content-Type': 'application/json' } });
      addActivity('Resume '+rm+' telah diverifikasi','var(--success)');saveData();loadVerifikasi();showToast('Resume '+rm+' berhasil diverifikasi','success');
    } catch(err) { showToast('Terjadi kesalahan','error'); }
  });
}


/* ============================================================
   EXPORT
   ============================================================ */
function exportExcel(){var data=patients.map(function(p){var r=resumes.find(function(x){return x.rm===p.rm;});return{'No_RM':p.rm,'Nama':p.nama,'NIK':p.nik,'Tgl_Lahir':p.tglLahir,'JK':p.jk,'Pendidikan':p.pendidikan,'Pekerjaan':p.pekerjaan,'Alamat':p.alamat,'Telp':p.telp,'Tgl_Masuk':p.tglMasuk,'Tgl_Keluar':p.tglKeluar,'Poli':p.poli,'Dokter':p.dokter,'Cara_Bayar':p.bayar,'Ruang':p.ruang,'Status':p.status,'Diagnosis':r?r.diagUtama:'','ICD':r?r.diagUtamaICD:'','DPJP':r?r.dpjp:''};});downloadXLSX(data,'Data_Pasien_E-Resume');}
function exportCSV(){exportExcel();}
function exportQGIS(){var h='No_RM,Nama,Alamat,Poli,Diagnosis,ICD,Status,Latitude,Longitude\n';var rows=patients.map(function(p){var r=resumes.find(function(x){return x.rm===p.rm;});var lat=(-6.17+(hashStr(p.nama)%1000)/1000*0.1).toFixed(6),lng=(106.79+(hashStr(p.rm)%1000)/1000*0.1).toFixed(6);return p.rm+',"'+p.nama+'","'+p.alamat+'",'+p.poli+',"'+(r?r.diagUtama:'')+'",' +(r?r.diagUtamaICD:'')+','+p.status+','+lat+','+lng;}).join('\n');var blob=new Blob([h+rows],{type:'text/csv;charset=utf-8;'});var link=document.createElement('a');link.href=URL.createObjectURL(blob);link.download='QGIS_GeoCSV_Pasien.csv';link.click();showToast('GeoCSV berhasil diunduh','success');}
function exportRekapExcel(){var data=resumes.map(function(r){var p=patients.find(function(x){return x.rm===r.rm;});return{'No_RM':r.rm,'Nama':p?p.nama:'','Tgl_Masuk':r.tglMasuk,'Tgl_Keluar':r.tglKeluar,'Poli':p?p.poli:'','Diagnosis':r.diagUtama,'ICD':r.diagUtamaICD,'DPJP':r.dpjp,'Status':r.status};});downloadXLSX(data,'Rekap_Resume');}
function downloadXLSX(data,filename){if(!data.length){showToast('Tidak ada data','error');return;}var ws=XLSX.utils.json_to_sheet(data),wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,'Data');XLSX.writeFile(wb,filename+'.xlsx');showToast(filename+'.xlsx berhasil diunduh','success');}
function hashStr(s){var h=0;for(var i=0;i<s.length;i++){h=((h<<5)-h)+s.charCodeAt(i);h|=0;}return Math.abs(h);}

/* ============================================================
   PENGATURAN
   ============================================================ */
function loadSettings(){
  document.getElementById('setTotalPasien').textContent=patients.length;document.getElementById('setTotalResume').textContent=resumes.length;
  var el=document.getElementById('doctorList');el.innerHTML='';
  doctors.forEach(function(d,i){var div=document.createElement('div');div.className='dynamic-row';div.id='doctor-row-'+i;div.innerHTML='<div class="col-md-4"><input type="text" class="form-control doc-name" value="'+d.name+'" placeholder="Nama dokter"></div><div class="col-md-3"><input type="text" class="form-control doc-sip" value="'+d.sip+'" placeholder="No. SIP"></div><div class="col-md-3"><input type="text" class="form-control doc-poli" value="'+d.poli+'" placeholder="Poliklinik"></div><button class="btn-remove-row" onclick="removeDoctorRow('+i+')"><i class="fas fa-times"></i></button>';el.appendChild(div);});
}
function addDoctorRow(){var el=document.getElementById('doctorList'),idx=el.children.length;var div=document.createElement('div');div.className='dynamic-row';div.id='doctor-row-'+idx;div.innerHTML='<div class="col-md-4"><input type="text" class="form-control doc-name" value="" placeholder="Nama dokter"></div><div class="col-md-3"><input type="text" class="form-control doc-sip" value="" placeholder="No. SIP"></div><div class="col-md-3"><input type="text" class="form-control doc-poli" value="" placeholder="Poliklinik"></div><button class="btn-remove-row" onclick="removeDoctorRow('+idx+')"><i class="fas fa-times"></i></button>';el.appendChild(div);}
function removeDoctorRow(idx){var el=document.getElementById('doctor-row-'+idx);if(el)el.remove();}
function saveSettings(){var rows=document.getElementById('doctorList').children;doctors=[];for(var i=0;i<rows.length;i++){var n=rows[i].querySelector('.doc-name').value.trim(),s=rows[i].querySelector('.doc-sip').value.trim(),p=rows[i].querySelector('.doc-poli').value.trim();if(n)doctors.push({name:n,sip:s,poli:p});}populateDoctorSelects();saveData();loadSettings();showToast('Pengaturan berhasil disimpan','success');}
function resetData(){showConfirm('Reset Data','Kembalikan ke data awal?',function(){patients=getDefaultPatients();resumes=getDefaultResumes();doctors=DOCTORS_DEFAULT.slice();activities=[];saveData();populateDoctorSelects();loadSettings();showToast('Data berhasil direset','success');});}
function clearAllData(){showConfirm('Hapus Semua','SEMUA data akan dihapus permanen?',function(){patients=[];resumes=[];activities=[];saveData();loadSettings();showToast('Semua data berhasil dihapus','success');});}

/* ============================================================
   HELPERS
   ============================================================ */
function formatDate(d){if(!d)return'-';var p=d.split('-');if(p.length===3)return p[2]+'/'+p[1]+'/'+p[0];return d;}
function getBadge(s){var m={'Lengkap':'badge-lengkap','Draft':'badge-draft','Menunggu Verifikasi':'badge-verifikasi'};return '<span class="badge-status '+(m[s]||'badge-draft')+'">'+s+'</span>';}
function setSelectValue(id,val){var el=document.getElementById(id);if(!el)return;for(var i=0;i<el.options.length;i++){if(el.options[i].value===val){el.selectedIndex=i;return;}}el.selectedIndex=0;}
function setRadioValue(name,val){document.querySelectorAll('input[name="'+name+'"]').forEach(function(r){r.checked=(r.value===val);});}
function getRadioValue(name){var c=document.querySelector('input[name="'+name+'"]:checked');return c?c.value:'';}
function populateDoctorSelects(){var o='<option value="">Pilih...</option>'+doctors.map(function(d){return '<option value="'+d.name+'">'+d.name+'</option>';}).join('');var r1=document.getElementById('regDokter'),r2=document.getElementById('resDPJP');if(r1)r1.innerHTML=o;if(r2)r2.innerHTML=o;}

document.addEventListener('DOMContentLoaded',init);
