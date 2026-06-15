function showContent(pageId) {
    // ป้องกันไม่ให้หน้าเว็บเลื่อนกลับไปด้านบนสุดเวลาเกิดการคลิกลิงก์ #
    if (window.event) {
        window.event.preventDefault();
    }

    // 1. ซ่อนทุกๆ หน้าเพจก่อน โดยการลบคลาส active ออก
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });

    // 2. ค้นหาและดึงหน้าเพจที่ต้องการแสดงขึ้นมา
    const selectedPage = document.getElementById(pageId);
    if (selectedPage) {
        selectedPage.classList.add('active');
    }

    // 3. จัดการเปลี่ยนไฮไลต์สีของแท็บเมนูด้านซ้ายให้ตรงกัน
    const links = document.querySelectorAll('.sidebar ul li a');
    links.forEach(link => {
        link.classList.remove('active-menu');
    });
    
    // กำหนดไฮไลต์ตาม id ของเมนูที่ผูกกับหน้าเพจนั้นๆ
    const targetMenu = document.getElementById('menu-' + pageId);
    if (targetMenu) {
        targetMenu.classList.add('active-menu');
    }
}
function toggleAnswers() {
    // ดึงกล่องเฉลยทั้งหมดขึ้นมาคัดกรอง
    const answers = document.querySelectorAll('.hidden-answer');
    
    answers.forEach(ans => {
        // สลับสถานะ (ถ้าซ่อนอยู่ก็แสดง ถ้าแสดงอยู่ก็ซ่อน)
        ans.classList.toggle('show');
    });

    // เปลี่ยนข้อความบนปุ่มกดเล่นๆ ให้เข้ากับสถานะหน้าจอ
    const btn = document.querySelector('.btn-check');
    if (btn.innerText === "ตรวจคำตอบ / แสดงเฉลย") {
        btn.innerText = "ซ่อนเฉลย";
    } else {
        btn.innerText = "ตรวจคำตอบ / แสดงเฉลย";
    }
}