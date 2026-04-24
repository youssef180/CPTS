interface vehicule {
	make: string;
	model: string;
	year: number;
	start: () => void;
}

class Car implements vehicule {
	make: string;
	model: string;
	year: number;
	constructor(make: string, model: string, year: number) {
		this.make = make;
		this.model = model;
		this.year = year;
	}
	start = () => console.log(TheCar);
}
var TheCar = new Car("Dodge", "RAM TRX", 2025);
TheCar.start();
