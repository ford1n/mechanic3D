const btnfaucet = document.querySelector("#btn-faucet");
const btnhandle = document.querySelector("#btn-handle");
const btnflush = document.querySelector("#btn-flush");
const title = document.querySelector("#faults-title");
const list = document.querySelector("#faults-list");
const viewer3D = document.querySelector("#viewer-3D");
const subtabs = document.querySelector("#faucet-subtabs");
const btntwovalue = document.querySelector("#sub-two-value");
const btnsinglelever = document.querySelector("#sub-single-lever");
btnflush.addEventListener ("click", function() {
    btnflush.classList.add('active');
    btnfaucet.classList.remove('active');
    btnhandle.classList.remove('active');
    viewer3D.src = "flush.glb";
    title.textContent = "Типовые неисправности: Слив бачка";
    subtabs.style.display = "none";
    list.innerHTML = `
    <li><strong>Течь воды:</strong> износ резинового клапана</li>
    <li><strong>Перелив через верх:</strong> неправильная регулировка или залипание поплавка</li>
    <li><strong>Кнопка западает:</strong> обрыв или перекос пластиковой тяги кнопки</li>
    `;
});
btnfaucet.addEventListener ("click", function() {
    btnfaucet.classList.add('active');
    btnflush.classList.remove('active');
    btnhandle.classList.remove('active');
    viewer3D.src = "faucet.glb";
    subtabs.style.display = "flex";
    title.textContent = "Типовые неисправности: Двухвентильный кран";
    list.innerHTML = `
    <li><strong>Протечка из носика (излива) при закрытых вентилях:</strong> износ резиновой прокладки или керамических пластин внутри кран-буксы</li>
    <li><strong>Течь воды из-под самого вентиля (барашка):</strong>  износ сальникового уплотнителя на штоке вентиля</li>
    <li><strong>Слабый напор воды или разбрызгивание струи:</strong> засорение сетчатого фильтра (аэратора) на кончике излива известковым налетом</li>
     `;
});
btnhandle.addEventListener ("click", function() {
    btnhandle.classList.add('active');
    btnflush.classList.remove('active');
    btnfaucet.classList.remove('active');
    subtabs.style.display = "none";
    viewer3D.src = "handle.glb";
    title.textContent = "Типовые неисправности: Дверная ручка";
    list.innerHTML = `
    <li><strong>Ручка провисает или не возвращается в исходное положение:</strong> поломка или ослабление возвратной пружины</li>
    <li><strong>Ручка проворачивается вхолостую (язычок не убирается):</strong> износ или выпадение соединительного квадратного стержня (шпинделя)</li>
    <li><strong>Скрип и тугой ход при нажатии:</strong> высыхание смазки или перекос механизма защелки в дверном полотне</li>
    `;
});
btntwovalue.addEventListener ("click", function() {
    btntwovalue.classList.add('active');
    btnsinglelever.classList.remove('active');
    viewer3D.src = "faucet.glb";
    title.textContent = "Типовые неисправности: Двухвентильный кран";
    list.innerHTML = `
    <li><strong>Протечка из носика (излива) при закрытых вентилях:</strong> износ резиновой прокладки или керамических пластин внутри кран-буксы</li>
    <li><strong>Течь воды из-под самого вентиля (барашка):</strong> износ сальникового уплотнителя на штоке вентиля</li>
    <li><strong>Слабый напор воды или разбрызгивание струи:</strong> засорение сетчатого фильтра (аэратора) на кончике излива известковым налетом</li>
     `;
});
btnsinglelever.addEventListener ("click", function() {
    btnsinglelever.classList.add('active');
    btntwovalue.classList.remove('active');
    viewer3D.src = "singlel.glb";
    title.textContent = "Типовые неисправности: Однорычажный кран";
    list.innerHTML = `
    <li><strong>Протечка из носика (излива) в закрытом положении:</strong> износ или повреждение керамических пластин внутри сменного картриджа (решается полной заменой картриджа)</li>
    <li><strong>Течь воды из-под самой ручки (рычага) или тугой ход:</strong> засорение картриджа известковым налетом, ржавчиной либо ослабление прижимной гайки, фиксирующей картридж в корпусе</li>
    <li><strong>Протечка из-под поворотного гусака (излива) или ослабление напора:</strong> износ резиновых уплотнительных колец на основании излива либо засорение сетки аэратора</li>
    `;
});
const urlParams = new URLSearchParams(window.location.search);
const detectedItem = urlParams.get("item");
if (detectedItem === "flush") btnflush.click();
if (detectedItem === "handle") btnhandle.click();
if (detectedItem === "single_lever") btnsinglelever.click();
if (detectedItem === "two_valve") btnfaucet.click();