

// document.getElementById("count").innerText = 5

let age = 25

console.log(age)

let counter = 0;

function increamnt() {
    counter++;
    console.log(counter)
    document.getElementById("count").innerText = counter
}

let saveNum = document.getElementById("save-el")

let first = true

save = ()=>{
    if (first){
        saveNum.innerText += " "+counter;
        first = false;
    } else{
        saveNum.innerText += " - "+counter;
    }
    counter = 0;
    document.getElementById("count").innerText = counter
}