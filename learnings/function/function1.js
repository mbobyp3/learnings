//Function
//syntax function secara umum:
//function name(paramater) {}
//name/double: nama/variabel dari fungsi tersebut. aturannya mirip deklarasi variabel pada umumnya.
//parameter/num: deklarasi parameternya
function double(num) {
    return num * 2;
}
//perhatikan kode di bawah ini. functionnya dideklarasikan sekali, manfaatnya bisa digunakan berkali-kali
const doubleOf2 = double(2);
const doubleOf3 = double(3);
const doubleOf4 = double(4);

console.log(`${doubleOf2}, ${doubleOf3}, ${doubleOf4}`);

function cyrcleArea(radius) {
    return Math.PI * (radius ** 2);
}

function triangleArea(base, height) {
    return (base * height) / 2;
}