function choices(id,values,series){
 const container=document.getElementById(id)
 const group=document.createElement('div')
 group.className='model-group'
 if(series){
  const caption=document.createElement('strong')
  caption.textContent=series
  container.append(caption,group)
 }
 values.forEach((value,i)=>{
  const label=document.createElement('label')
  const radio=document.createElement('input')
  radio.type='radio'
  radio.name=id
  radio.value=value
  radio.checked=series ? value==="Планета 2" : i===0
  radio.addEventListener('change',update)
  label.append(radio,document.createTextNode(value))
  if(series) group.append(label)
  else container.append(label)
 })
}
function update(){
 const bike=document.querySelector('#bikes :checked').value
 const volts=document.querySelector('#volts :checked').value
 const power=document.querySelector('#watts :checked').value
 const basic=power==='140 Вт'
 const price=basic?'7 000 ₽':'7 500 ₽'
 document.querySelectorAll('[data-w]').forEach(button=>button.setAttribute('aria-pressed',String(power.startsWith(button.dataset.w))))
 const selection=bike+' · '+power+' · '+price
 document.getElementById('name').textContent=bike+' · '+power
 document.getElementById('cost').textContent=price+' ↗'
 document.getElementById('selection').textContent=selection
 const text=encodeURIComponent('Здравствуйте! Интересует комплект CDI для '+bike+' на '+power+' за '+price+'. '+(volts==='Не знаю'?'Напряжение генератора пока не знаю.':'Штатный генератор на '+volts+'.')+' Подойдёт ли комплект и сколько стоит доставка?')
 document.getElementById('wa').href='https://wa.me/79128228991?text='+text
 document.getElementById('tg').href='https://t.me/+79128228991?text='+text
 document.getElementById('mail').href='mailto:docent90@mail.ru?subject='+encodeURIComponent('Комплект CDI · '+bike)+'&body='+text
 if(!basic){
  document.getElementById('advice').textContent='В комплекте есть проводка и переходники. Перед оплатой уточните у Сергея совместимость генератора на 200 Вт с вашей моделью и напряжение системы.'
  return
 }
 const lines=[]
 if(volts==='6 В')lines.push('Замените все потребители на 12-вольтовые.')
 if(volts==='Не знаю')lines.push('Если штатный генератор на 6 В, все потребители нужно заменить на 12-вольтовые.')
 if(volts==='12 В')lines.push('Напряжение штатной сети совпадает с напряжением комплекта.')
 lines.push('Можно ездить без АКБ. Если используете аккумулятор, он должен быть на 12 В.')
 if(bike.startsWith('Юпитер')||bike.startsWith('Ява')){
  const trim='крышку зажигания нужно подточить изнутри, чтобы её не задевала метка маховика.'
  if(volts==='6 В')lines.push('При установке '+trim)
  else if(volts==='Не знаю')lines.push('На версии 6 В '+trim)
  else if(bike.startsWith('Юпитер'))lines.push('Уточните у продавца, потребуется ли подточить крышку зажигания на вашей версии Юпитера.')
 }
 document.getElementById('advice').replaceChildren(...lines.map(text=>{
  const p=document.createElement('p')
  p.textContent=text
  return p
 }))
}
choices('watts',['140 Вт','200 Вт'])
choices('bikes',['ИЖ-49','ИЖ-56','Планета 1','Планета 2','Планета 3','Планета 4','Планета 5'],'ИЖ · Планета')
choices('bikes',['Юпитер 1','Юпитер 2','Юпитер 3','Юпитер 4','Юпитер 5'],'ИЖ · Юпитер')
choices('bikes',['Ява 634','Ява 638'],'Ява')
choices('volts',['Не знаю','6 В','12 В'])
update()



document.querySelectorAll('[data-w]').forEach(button=>{
 button.onclick=()=>{
  document.querySelector('#watts input[value="'+button.dataset.w+' Вт"]').checked=true
  update()
 }
})

const menu=document.getElementById('menu')
const sections=document.getElementById('sections')
function toggleMenu(open){
 menu.setAttribute('aria-expanded',String(open))
 sections.classList.toggle('expanded',open)
}
menu.onclick=()=>toggleMenu(!sections.classList.contains('expanded'))
sections.addEventListener('click',()=>toggleMenu(false))
document.addEventListener('keydown',e=>{
 if(e.key==='Escape' && sections.classList.contains('expanded')){
  toggleMenu(false)
  menu.focus()
 }
})
