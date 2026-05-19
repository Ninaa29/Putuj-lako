document.getElementById("destinacija").addEventListener("change", prikaziTip);

function prikaziTip(){

let grad = document.getElementById("destinacija").value;

if(
grad=="Pariz" ||
grad=="Rim" ||
grad=="Barselona" ||
grad=="Prag" ||
grad=="Tokio" ||
grad=="London" ||
grad=="Dubai"
){
document.getElementById("tipSekcija").style.display="block";
}
else{
document.getElementById("tipSekcija").style.display="none";
}

}

window.onload = function(){

let params = new URLSearchParams(window.location.search);
let grad = params.get("grad");

if(grad){
document.getElementById("destinacija").value = grad;
prikaziTip();
}

}

function planPutovanja(){

let destinacija = document.getElementById("destinacija").value;
let dani = parseInt(document.getElementById("dani").value);
let budzet = parseInt(document.getElementById("budzet").value);
let tip = document.getElementById("tip").value;
let aktivnosti = [];

if(destinacija=="Pariz"){

if(tip=="Романтично"){

if(budzet<=800){
aktivnosti=[
"Шетња поред Сене",
"Ајфелов торањ",
"Монмартр",
"Вечера у ресторану",
"Кафићи у Паризу",
"Парк",
"Одмор"
];
}
else{
aktivnosti=[
"Luxury вечера",
"Private тура",
"VIP Ајфелов торањ",
"Луксузан хотел",
"Shopping",
"Spa",
"Одмор"
];
}

}

else if(tip.includes("Авант")){

if(budzet<=800){
aktivnosti=[
"Пешачка тура по граду",
"Вожња бициклима",
"Street food",
"Локални квартови",
"Музеји",
"Парк",
"Одмор"
];
}
else{
aktivnosti=[
"Helikopter тура",
"Private guide",
"Escape room",
"VIP активности",
"Luxury музеји",
"Private transport",
"Одмор"
];
}

}

else{
aktivnosti=[
"Ајфелов торањ",
"Лувр",
"Сена",
"Монмартр",
"Шопинг",
"Версај",
"Одмор"
];
}

}

else if(destinacija=="Rim"){
aktivnosti=["Колосеум","Ватикан","Фонтана Треви","Пијаца","Ресторан","Шетња по граду"];
}

else if(destinacija=="Barselona"){
aktivnosti=["Саграда","Парк Гуел","Плажа","Ла Рамбла","Тапаси","Одмор"];
}

else if(destinacija=="Prag"){
aktivnosti=["Карлов мост","Дворац","Стари град","Крстарење"];
}

else if(destinacija=="Tokio"){
aktivnosti=["Шибуја","Храм","Акихабара","Торањ","Шопинг","Парк","Одмор"];
}

else if(destinacija=="London"){
aktivnosti=["Биг Бен","Палата","London Eye","Bridge","Музеј","Shopping"];
}

else if(destinacija=="Dubai"){
aktivnosti=["Бурџ Калифа","Safari","Mall","Beach","Вечера"];
}

else if(destinacija=="Bec"){
aktivnosti=["Шенбрун","Опера","Музеји","Кафићи","Центар"];
}

else if(destinacija=="Budimpesta"){
aktivnosti=["Парламент","Дворац","Терме","Крстарење"];
}

else if(destinacija=="Venecija"){
aktivnosti=["Гондола","Трг","Канали"];
}
if(aktivnosti.length == 0){
    document.getElementById("rezultat-box").innerHTML =
    "Нема плана за ову комбинацију.";
    return;
}
if(dani > aktivnosti.length){
document.getElementById("rezultat-box").innerHTML =
"Максималан број дана за ову дестинацију је " + aktivnosti.length + ".";
return;
}

let plan = "";

for(let i=1; i<=dani; i++){
plan += "Дан " + i + " - " + aktivnosti[i-1] + "<br>";
}

document.getElementById("rezultat-box").innerHTML =
"<h3>План путовања</h3>" +
"<p><b>Дестинација:</b> " + destinacija + "</p>" +
"<p><b>Број дана:</b> " + dani + "</p>" +
"<p><b>Буџет:</b> " + budzet + "€</p>" +
( document.getElementById("tipSekcija").style.display=="block" ? "<p><b>Тип:</b> "+tip+"</p>" : "" ) +
"<br>" +
plan;
}