"use strict";
class Car {
	make;
	model;
	year;
	constructor(make, model, year) {
		this.make = make;
		this.model = model;
		this.year = year;
	}
	start = () => console.log(TheCar);
}
var TheCar = new Car("Dodge", "RAM TRX", 2025);
TheCar.start();
//# sourceMappingURL=index.js.map
