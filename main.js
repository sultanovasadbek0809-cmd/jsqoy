// 1-topshiriq: Qo'ylarni sanash
alert("Uyqingiz kelmasa qoylarni sanang !");
let son = +prompt("Nechta qoyni sanamoqchisiz ?");
let natija = "";

for (let i = 1; i <= son; i++) {
    natija += i === 1 ? `${i} qo'y... ` : `${i} qo'ylar... `;
}
console.log(natija);



alert("Kvadrat yasang !");


while (true) {
    let kiritish = prompt("Kvadrat tomonini kiriting !");
    son = parseInt(kiritish); 

    if (!isNaN(son) && son > 0) {
        break;
    }
}

for (let i = 0; i < son; i++) {
    let qator = "";

    for (let j = 0; j < son; j++) {
        if (i === 0 || i === son - 1 || j === 0 || j === son - 1 || i === j) {
            qator += "[*]";
        } else {
            qator += "   "; 
        }
    }
    
    console.log(qator);
}



