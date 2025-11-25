// JavaScript

console.log('Hello world!');
const map = L.map('map').setView([33.671259588297005, 130.44444514236258], 15);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {attribution: '<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank">国土地理院</a>',}).addTo(map);
//アイコン
const whiteIcon = L.icon({
  iconUrl: 'images/ico.png',
  shadowUrl: 'images/ico_shadow.png',

iconSize:     [40, 40], // size of the icon
shadowSize:   [40, 40], // size of the shadow
iconAnchor:   [20, 40], // point of the icon which will correspond to marker's location
shadowAnchor: [20, 40],  // the same for the shadow
popupAnchor:  [0, -42] // point from which the popup should open relative to the iconAnchor
});

L.marker([33.6709936688534, 130.44490232071473], { icon: whiteIcon }).addTo(map).bindPopup('にっ！');
// L.marker([33.6709936688534, 130.44490232071473], { icon: pinkIcon }).addTo(map).bindPopup('こんにちは！');

// クリック位置の緯度経度表示
const popup = L.popup();

function onMapClick(e) {
  popup
    .setLatLng(e.latlng)
    .setContent("ここは" + e.latlng.toString() + "です")
    .openOn(map);
}

map.on('click', onMapClick);

const circle = L.circle([33.670903, 130.444912], {
  color: 'red', //円の輪郭線の色
  fillColor: 'rgba(12, 175, 200, 1)', //円の塗りつぶしの色
  fillOpacity: 0.3, //塗りつぶしの不透明度
  radius: 1000 //半径、メートルで指定
}).addTo(map);

circle.bindPopup("半径1kmの範囲");

// 多角形の表示
const polygon = L.polygon([
  [33.680283, 130.444708],
  [33.664282, 130.437284],
  [33.662889, 130.451832]
], {
  color: 'red',
  fillColor: '#f03',
  fillOpacity: 0.3
}).addTo(map);


