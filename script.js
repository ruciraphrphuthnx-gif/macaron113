// script.js
document.addEventListener('DOMContentLoaded', ()=> {
  // คำนวณรวม (ใน booking.html)
  const checkboxes = document.querySelectorAll('.menu-select input[type="checkbox"]');
  const totalEl = document.getElementById('total');
  function calcTotal(){
    let t = 0;
    checkboxes.forEach(cb=>{
      if(cb.checked){
        t += Number(cb.dataset.price || 0);
      }
    });
    totalEl && (totalEl.textContent = `฿${t}`);
  }
  checkboxes.forEach(cb => cb.addEventListener('change', calcTotal));
  calcTotal();

  // ฟอร์มจอง
  const form = document.getElementById('bookingForm');
  if(form){
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const date = document.getElementById('date').value;
      const time = document.getElementById('time').value;
      const guests = document.getElementById('guests').value;
      // รวบรวมเมนูที่เลือก
      const items = [];
      checkboxes.forEach(cb=>{
        if(cb.checked) items.push({name:cb.dataset.name, price: cb.dataset.price});
      });

      // แสดงข้อความยืนยัน (คุณสามารถต่อเพื่อส่งข้อมูลไป server ได้)
      const confirmation = document.getElementById('confirmation');
      const total = Array.from(checkboxes).reduce((sum,cb)=> sum + (cb.checked?Number(cb.dataset.price):0), 0);
      const list = items.length ? items.map(i=>`${i.name} (฿${i.price})`).join(', ') : 'ไม่มีรายการ';
      confirmation.classList.remove('hidden');
      confirmation.innerHTML = `
        <div style="background:#fff;padding:18px;border-radius:10px;box-shadow:0 6px 18px rgba(0,0,0,0.05);max-width:700px;margin:18px auto;">
          <h3>ยืนยันการจอง</h3>
          <p><strong>ชื่อ:</strong> ${escapeHtml(name)}</p>
          <p><strong>วันที่/เวลา:</strong> ${date} ${time}</p>
          <p><strong>ผู้ร่วม:</strong> ${guests} คน</p>
          <p><strong>รายการที่เตรียม:</strong> ${list}</p>
          <p><strong>รวม:</strong> ฿${total}</p>
          <p style="color:green">ระบบได้บันทึกการจอง (ยังไม่ส่งจริงไป server)</p>
        </div>
      `;
      form.reset();
      calcTotal();
    });
  }

  // ฟังก์ชันป้องกัน XSS เบื้องต้น
  function escapeHtml(unsafe) {
    return unsafe
      .replaceAll('&', "&amp;")
      .replaceAll('<', "&lt;")
      .replaceAll('>', "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }
});
// ===== ระบบสมัคร / เข้าสู่ระบบ =====
document.addEventListener("DOMContentLoaded", ()=>{
  // สมัครสมาชิก
  const registerForm = document.getElementById("registerForm");
  if(registerForm){
    registerForm.addEventListener("submit",(e)=>{
      e.preventDefault();
      const username = document.getElementById("username").value.trim();
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value;
      if(!username || !email || !password){
        alert("กรุณากรอกข้อมูลให้ครบ");
        return;
      }

      const users = JSON.parse(localStorage.getItem("users")||"[]");
      if(users.find(u=>u.username===username)){
        alert("ชื่อผู้ใช้นี้มีอยู่แล้ว");
        return;
      }

      users.push({username,email,password});
      localStorage.setItem("users",JSON.stringify(users));
      alert("สมัครสมาชิกสำเร็จ! โปรดเข้าสู่ระบบ");
      window.location.href="login.html";
    });
  }

  // เข้าสู่ระบบ
  const loginForm = document.getElementById("loginForm");
  if(loginForm){
    loginForm.addEventListener("submit",(e)=>{
      e.preventDefault();
      const username = document.getElementById("loginUsername").value.trim();
      const password = document.getElementById("loginPassword").value;
      const users = JSON.parse(localStorage.getItem("users")||"[]");
      const user = users.find(u=>u.username===username && u.password===password);
      if(!user){
        alert("ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง");
        return;
      }
      localStorage.setItem("currentUser",JSON.stringify(user));
      alert(`ยินดีต้อนรับ ${user.username}`);
      window.location.href="booking.html";
    });
  }

  // ป้องกันไม่ให้เข้า booking.html ถ้ายังไม่ล็อกอิน
  if(window.location.pathname.includes("booking.html")){
    const currentUser = JSON.parse(localStorage.getItem("currentUser")||"null");
    if(!currentUser){
      alert("กรุณาเข้าสู่ระบบก่อนจองโต๊ะ");
      window.location.href="login.html";
    }
  }
});
