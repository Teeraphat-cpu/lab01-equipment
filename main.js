// โหลดข้อมูลอุปกรณ์จาก public/data.json
// CP3: เปิด DevTools แท็บ Network แล้วหา request ของไฟล์นี้
const response = await fetch('/data.json')
const items = await response.json()

document.querySelector('#summary').textContent = `มีอุปกรณ์ ${items.length} รายการ`

// CP5: แสดงอุปกรณ์แต่ละชิ้นใน <ul id="equipment-list"> พร้อมคำว่า "ว่าง" หรือ "ถูกยืม"
const listElement = document.querySelector('#equipment-list')
listElement.textContent = ''

items.forEach((item) => {
  const li = document.createElement('li')
  const statusText = item.available ? 'ว่าง' : 'ถูกยืม'
  li.textContent = `${item.name} - ${statusText}`
  listElement.appendChild(li)
})
