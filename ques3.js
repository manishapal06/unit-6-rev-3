// Interface simulation
class IFlyStrategy {
    fly() {}
}

// Strategy 1
class FastFly extends IFlyStrategy {
    fly() {
        console.log("Flying fast like a rocket!");
    }
}

// Strategy 2
class NoFly extends IFlyStrategy {
    fly() {
        console.log("I cannot fly");
    }
}

// Duck class accepting strategy dynamically
class Duck {
    constructor(strategy) {
        this.strategy = strategy;
    }

    performFly() {
        this.strategy.fly();
    }

    setFlyStrategy(newStrategy) {
        this.strategy = newStrategy;
    }
}

// Testing as required
const duck = new Duck(new FastFly());
duck.performFly(); // fast flying

duck.setFlyStrategy(new NoFly());
duck.performFly(); // cannot fly
