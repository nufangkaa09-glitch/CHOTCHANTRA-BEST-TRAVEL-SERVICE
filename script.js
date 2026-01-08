// ===============================
// 🚗 ข้อมูลรถ
// ===============================
const cars = [
  {
    name: "รถตู้ VIP",
    seat: "9–14 ที่นั่ง",
    price: "2,500 บาท / วัน",
    desc: "รถตู้ระดับพรีเมียม เบาะนุ่ม นั่งสบาย เดินทางอย่างมีสไตล์",
    img: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "รถบัส",
    seat: "35–50 ที่นั่ง",
    price: "6,500 บาท / วัน",
    desc: "รถบัส สำหรับทริปองค์กรและหมู่คณะระดับมืออาชีพ",
    img: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "รถตู้ธรรมดา",
    seat: "20–30 ที่นั่ง",
    price: "4,500 บาท / วัน",
    desc: "ตัวเลือกสมดุล ระหว่างความคล่องตัวและความหรูหรา",
    img: "https://images.unsplash.com/photo-1597008641621-2c0c6d95e56b?auto=format&fit=crop&w=900&q=80"
  }
];

// ===============================
// แสดงรถ
// ===============================
const carBox = document.getElementById("car-list");
if(carBox){
  cars.forEach((c,i)=>{
    const div=document.createElement("div");
    div.className="car-card glow";
    div.innerHTML=`
      <img src="${c.img}">
      <h3>${c.name}</h3>
    `;
    div.onclick=()=>openPopup(i);
    carBox.appendChild(div);
  });
}

// ===============================
// Popup (เวอร์ชันหรู)
// ===============================
function openPopup(i){
  const c=cars[i];

  document.getElementById("p-img").src = c.img;
  document.getElementById("p-name").innerText = c.name;
  document.getElementById("p-seat").innerText = c.seat;
  document.getElementById("p-price").innerText = c.price;
  document.getElementById("p-desc").innerText = c.desc;

  localStorage.setItem("car", c.name);
  localStorage.setItem("seat", c.seat);

  const pop = document.getElementById("popup");
  pop.style.display="flex";
  pop.querySelector(".popup-box").classList.add("glow");
}

function closePopup(){
  document.getElementById("popup").style.display="none";
}
