// Shared subjects list (labels include Arabic + English)
const subjects = {
  Lecture: [
    { value: "محاضرة انجليزي - English Lecture", label: "محاضرة انجليزي - English Lecture" },
    { value: "محاضرة فيزيا - Physics Lecture", label: "محاضرة فيزيا - Physics Lecture" },
    { value: "محاضرة اساسيات البرمجة - Programming Basics Lecture", label: "محاضرة اساسيات البرمجة - Programming Basics Lecture" },
    { value: "محاضرة اساسيات علوم الحاسب - CS Basics Lecture", label: "محاضرة اساسيات علوم الحاسب - CS Basics Lecture" },
    { value: "محاضرة رياضيات (1) - Math Lecture (1)", label: "محاضرة رياضيات (1) - Math Lecture (1)" },
    { value: "محاضرة السياق الاجتماعي و تاريخ الحوسبة - Social Context Lecture", label: "محاضرة السياق الاجتماعي و تاريخ الحوسبة - Social Context Lecture" }
  ],
  Section: [
    { value: "سكشن انجليزي - English Section", label: "سكشن انجليزي - English Section" },
    { value: "سكشن سياق اجتماعي و تاريخ الحوسبة - Social Context Section", label: "سكشن سياق اجتماعي و تاريخ الحوسبة - Social Context Section" },
    { value: "سكشن رياضيات - Math Section", label: "سكشن رياضيات - Math Section" },
    { value: "معمل فيزيا - Physics Lab", label: "معمل فيزيا - Physics Lab" },
    { value: "سكشن اساسيات علوم الحاسب - CS Basics Section", label: "سكشن اساسيات علوم الحاسب - CS Basics Section" },
    { value: "سكشن اساسيات البرمجة معمل حاسب آلي (2) - Programming Lab (2)", label: "سكشن اساسيات البرمجة معمل حاسب آلي (2) - Programming Lab (2)" }
  ]
};

function onTypeChange(){
  const t = document.getElementById('type').value;
  const subject = document.getElementById('subject');
  const sectionRow = document.getElementById('sectionRow');
  subject.innerHTML = '<option value="">-- اختر --</option>';
  if(t === 'Section') sectionRow.style.display = 'block'; else sectionRow.style.display = 'none';
  const list = subjects[t] || [];
  list.forEach(s=>{
    const opt = document.createElement('option');
    opt.value = s.value;
    opt.textContent = s.label;
    subject.appendChild(opt);
  });
}

// Student-side form logic
document.getElementById('attendanceForm').addEventListener('submit', function(e){
  e.preventDefault();
  const name = document.getElementById('studentName').value.trim();
  const id = document.getElementById('studentId').value.trim();
  const type = document.getElementById('type').value;
  const subject = document.getElementById('subject').value;
  const sectionNumber = document.getElementById('sectionNumber').value || '-';
  const codeInput = document.getElementById('lectureCode').value.trim();
  const savedCode = localStorage.getItem('currentLectureCode');

  const msg = document.getElementById('message');

  if(!name || !id || !type || !subject || !codeInput){
    msg.textContent = '⚠️ يرجى ملء جميع الحقول.';
    return;
  }

  if(!savedCode || codeInput !== savedCode){
    msg.textContent = '❌ كود المحاضرة غير صحيح.';
    return;
  }

  const today = new Date().toLocaleDateString('ar-EG');
  const time = new Date().toLocaleTimeString('ar-EG');

  let attendanceList = JSON.parse(localStorage.getItem('attendanceList')) || [];

  // prevent duplicate same student same subject same day
  const already = attendanceList.some(s => s.id === id && s.subject === subject && s.day === today);
  if(already){
    msg.textContent = '⚠️ لقد قمت بالتسجيل لهذه المادة اليوم بالفعل.';
    return;
  }

  attendanceList.push({ name, id, sectionNumber, subject, day: today, time });
  localStorage.setItem('attendanceList', JSON.stringify(attendanceList));

  // save student info for next time
  localStorage.setItem('studentName', name);
  localStorage.setItem('studentId', id);
  localStorage.setItem('studentSection', sectionNumber);

  msg.textContent = '✅ تم تسجيل حضورك بنجاح!';
  this.reset();
});

// fill saved data
function fillSaved(){
  document.getElementById('studentName').value = localStorage.getItem('studentName') || '';
  document.getElementById('studentId').value = localStorage.getItem('studentId') || '';
  document.getElementById('sectionNumber').value = localStorage.getItem('studentSection') || '';
}

// load saved student on open
window.addEventListener('DOMContentLoaded', ()=>{
  document.getElementById('studentName').value = localStorage.getItem('studentName') || '';
  document.getElementById('studentId').value = localStorage.getItem('studentId') || '';
  document.getElementById('studentSection').value = localStorage.getItem('studentSection') || '';
  const code = localStorage.getItem('currentLectureCode');
  if(code){
    // show code in a non-sensitive place? we keep for instructor only - do nothing here.
  }
});