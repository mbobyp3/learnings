//lanjutkan dari file object2.js
const rectangle = {
    width: 5,
    height: 3,
};

rectangle.calculateArea = function() {
    return this.width * this.height; 
};

const result = rectangle.calculateArea();

console.log(result);
