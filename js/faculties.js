
let faculties = new Array();

// Клас Faculty 
class Faculty {
    constructor(name, type) {
        this.name = name;
        this.type = type; // "загальний", "технічний", "гуманітарний"
    }
}

// Читання з хмарного сховища
async function populate() {
    const requestURL = "https://api.jsonbin.io/v3/b/69261ccd43b1c97be9c5141c";
    const request = new Request(requestURL);
    const response = await fetch(request);

    if (response.ok) {
        const fac = await response.json();
        newFaculties(fac.record);
        showHeader();
        showFaculties();
    } else {
        alert("Помилка завантаження JSON");
    }
}

// Створення масиву об'єктів через клас
function newFaculties(obj) {
    let arr = obj;

    for (let f of arr) {
        let facultyObj = new Faculty(f.name, f.type);
        faculties.push(facultyObj);
    }
}

// Виведення заголовку
function showHeader() {
    const header = document.querySelector("header");
    const myH1 = document.createElement("h1");
    myH1.innerText = "Перелік факультетів";
    header.appendChild(myH1);
}

// Виведення даних
function showFaculties() {
    const main = document.querySelector("article");

    const divGeneral = document.createElement("div");
    const divTechnical = document.createElement("div");
    const divHuman = document.createElement("div");

    const hGen = document.createElement("h2");
    const hTech = document.createElement("h2");
    const hHum = document.createElement("h2");

    hGen.textContent = "Загальні факультети";
    hTech.textContent = "Технічні факультети";
    hHum.textContent = "Гуманітарні факультети";

    const listGen = document.createElement("ul");
    const listTech = document.createElement("ul");
    const listHum = document.createElement("ul");

    for (let f of faculties) {
        const li = document.createElement("li");
        li.textContent = f.name;

        if (f.type === "загальний") listGen.appendChild(li);
        else if (f.type === "технічний") listTech.appendChild(li);
        else if (f.type === "гуманітарний") listHum.appendChild(li);
    }

    divGeneral.appendChild(hGen);
    divGeneral.appendChild(listGen);

    divTechnical.appendChild(hTech);
    divTechnical.appendChild(listTech);

    divHuman.appendChild(hHum);
    divHuman.appendChild(listHum);

    main.appendChild(divGeneral);
    main.appendChild(divTechnical);
    main.appendChild(divHuman);
}

populate();
