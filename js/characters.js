const dragons = [
  {
    name: "Беззубик",
    abilities: ["Залп плазмы", "Эхолокация", "Маскировка (молнии)"],
    photo: "../image/toothless.jpg",
    gif: "../image/NightFury.gif",
  },
  {
    name: "Светлая Фурия",
    abilities: [
      "Маскировка в собственном залпе",
      "Плазменное дыхание",
      "Сверхзвуковая скорость",
    ],
    photo: "../image/lightFury.jpg",
    gif: "../image/lightFury.gif",
  },
  {
    name: "Громгильда",
    abilities: [
      "Магниевое пламя",
      "Ядовитые шипы из хвоста",
      "Невероятное чутье",
    ],
    photo: "../image/gromgilda.jpg",
    gif: "../image/gromgilda.gif",
  },
  {
    name: "Кривоклык",
    abilities: ["Самовоспламенение", "Огненное дыхание", "Цепкие когти"],
    photo: "../image/krivoklyk.jpg",
    gif: "../image/krivoklyk.gif",
  },
  {
    name: "Сарделька",
    abilities: [
      "Извержение лавы",
      "Создание громмелевой стали",
      "Полет задом наперед",
    ],
    photo: "../image/sardelka.jpg",
    gif: "../image/sardelka.gif",
  },
  {
    name: "Кошмарный Пристеголов",
    abilities: [
      "Выпуск горючего газа (левая г.)",
      "Искры и поджог газа (правая г.)",
      "Скрытность",
    ],
    photo: "../image/koshmarnyi.jpg",
    gif: "../image/koshmarnyi.gif",
  },
  {
    name: "Громобой",
    abilities: ["Звуковая ударная волна", "Жизнь под водой", "Иммунитет к яду"],
    photo: "../image/gromoboi.jpg",
    // gif: "../image/gromoboi.gif",
  },
  {
    name: "Грозокрыл",
    abilities: [
      "Четыре крыла для маневров",
      "Поворот головы на 360 градусов",
      "Огненные торнадо",
    ],
    photo: "../image/grozokryl.jpg",
    gif: "../image/grozokryl.gif",
  },
  {
    name: "Великий Смутьян",
    abilities: [
      "Ледяное дыхание",
      "Телепатический контроль драконов",
      "Колоссальная мощь",
    ],
    photo: "../image/velikii.jpg",
    // gif: "../image/velikii.gif",
  },
  {
    name: "Красная Смерть",
    abilities: ["Огромные огненные шары", "Шесть глаз", "Призыв драконов"],
    photo: "../image/redDeath.jpg",
    // gif: "../image/redDeath.gif",
  },
  {
    name: "Барашек",
    abilities: ["Теплая шерсть", "Вкусное мясо", "Потомство"],
    photo: "../image/barashek.jpg",
    // gif: "../image/barashek.gif",
  },
  {
    name: "Громорог",
    abilities: [
      "Поиск по запаху",
      "Таранный удар рогом",
      "Огненный залп на бегу",
    ],
    // photo: "../image/gromorog.jpg",
    // gif: "../image/gromorog.gif",
  },
];

const defaultPhoto = "../image/user.jpg";
const defaultGif = "../image/defaultGif.gif";
const cardsWrap = document.querySelector(".cardsWrap");

dragons.forEach((dragon) => {
  const card = document.createElement("div");
  card.classList.add("card");
  const abilities = dragon.abilities.join("<br> ");
  console.log(typeof dragon.abilities);

  card.innerHTML = `
    
        <div class="cardPhoto">
        <img class="photo static" src="${dragon.photo || defaultPhoto}" >
        <img class="photo gif gif" src="${dragon.gif || defaultGif}">

        </div>
        <div class="cardInfo">
            <h4>${dragon.name}</h4>
            <span>${abilities}</span>
        </div>
 
    `;

  const staticImg = card.querySelector(".static");
  const gifImg = card.querySelector(".gif");

  card.onmouseenter = () => {
    gifImg.style.opacity = "1";
  };

  card.onmouseleave = () => {
    gifImg.style.opacity = "0";
  };
  cardsWrap.append(card);
});
