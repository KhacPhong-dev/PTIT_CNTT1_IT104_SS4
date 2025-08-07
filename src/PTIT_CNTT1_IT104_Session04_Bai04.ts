type input = string | number;
function processInput(choose: input){
if (typeof choose === "string") {
    console.log(choose.length + " ký tự");
} else {
    if (choose % 2 === 0) {
        console.log("Số chẵn");
    } else {
        console.log("Số lẻ");
    }
}
}
processInput("Hello");
processInput(42);
processInput(7);
