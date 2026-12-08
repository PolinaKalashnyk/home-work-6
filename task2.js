var car1 = new Object();
car1.model = "BMW";
car1.speed = 120;
car1.run = function () {
    console.log(this.model + " їде зі швидкістю " + this.speed);
};
car1.stop = function () {
    console.log(this.model + " зупинилася");
};

car1.run();
car1.stop();

var car2 = new Object();
car2["model"] = "Audi";
car2["speed"] = 150;
car2["run"] = function () {
    console.log(this.model + " їде зі швидкістю " + this.speed);
};
car2["stop"] = function () {
    console.log(this.model + " зупинилася");
};

car2.run();
car2.stop();

var car3 = {
    model: "Toyota",
    speed: 100,
    run: function () {
        console.log(this.model + " їде зі швидкістю " + this.speed);
    },
    stop: function () {
        console.log(this.model + " зупинилася");
    }
};

car3.run();
car3.stop();
