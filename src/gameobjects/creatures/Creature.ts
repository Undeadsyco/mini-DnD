
// You can write more code here

/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */

export default interface Creature {

	 body: Phaser.Physics.Arcade.Body;
}

export default class Creature extends Phaser.GameObjects.Container {

	constructor(scene: Phaser.Scene, x?: number, y?: number) {
		super(scene, x ?? 0, y ?? 0);

		scene.physics.add.existing(this, false);
		this.body.collideWorldBounds = true;
		this.body.pushable = false;
		this.body.setOffset(-16, -16);
		this.body.setSize(32, 32, false);

		// main
		const main = scene.add.sprite(0, 0, "_MISSING");
		main.name = "main";
		this.add(main);

		// shadow
		const shadow = scene.add.sprite(0, 0, "_MISSING");
		shadow.name = "shadow";
		this.add(shadow);

		this.main = main;
		this.shadow = shadow;

		/* START-USER-CTR-CODE */
		// Write your code here.
		/* END-USER-CTR-CODE */
	}

	public main: Phaser.GameObjects.Sprite;
	public shadow: Phaser.GameObjects.Sprite;
	public maxHealth: number = 20;
	public health: number = 15;

	/* START-USER-CODE */

	// Write your code here.
	override state: ("passive" | "aggressive" | "damaged") = "passive";

	healthBar!: Phaser.GameObjects.Container;

	public modifiers = {
		attackSpeed: 1
	}

	public setAttackSpeed(value: number) {
		this.modifiers.attackSpeed = value;
	}

	public speed: number = 20;
	public setSpeed(value: number): this {
		this.speed = value;
		return this;
	}

	public radians = 0;
	public setRadians(radians: number): this {
		this.radians = parseFloat(radians.toPrecision(3));
		return this;
	}

	public handleWalk(radians: number) {
		this.setRadians(radians);
		this.body.setVelocity(this.speed * Math.cos(this.radians), this.speed * Math.sin(this.radians));
	}

	public handleIdle() {
		if (this.body.velocity.x || this.body.velocity.y) this.body.setVelocity(0, 0);
	}

	handleDamage() { }

	handleDeath() { }

	public adjustTimeScale() {
		console.log(this.getAll());
		this.getAll().forEach(sprite => sprite instanceof Phaser.GameObjects.Sprite ? sprite.anims.timeScale *= this.modifiers.attackSpeed : undefined);
	}

	public resetTimescale() {
		this.getAll().forEach(sprite => sprite instanceof Phaser.GameObjects.Sprite ? sprite.anims.timeScale = 1 : undefined);
	}

	/**
	 * updates the current health value and updates healthbar
	 * 
	 * @param value positive number to add health and negative to remove it
	 */
	public updateHealth(value: number) {
		this.health += value;
		const [redBar, whiteBar] = this.healthBar.list;
		const percent = this.health / this.maxHealth;
		(whiteBar as Phaser.GameObjects.Shape).setDisplaySize(
			(redBar as Phaser.GameObjects.Shape).displayWidth * percent,
			(redBar as Phaser.GameObjects.Shape).displayHeight
		);

		if (this.health <= 0) {
			this.handleDeath();
		}
	}

	protected init() {
		this.initEvents();
		this.addHealthBar();
	}

	protected initEvents() {
		this.on("idle", () => {
			this.handleIdle();
		});
		this.on("walk", (radians: number) => {
			this.handleWalk(radians);
		});
		this.on("damage", () => {
			this.handleDamage();
		});
		this.on("death", () => {
			this.handleDeath();
		});
	}

	protected addHealthBar() {
		// healthBar
		const healthBar = this.scene.add.container(0, -5);
		this.add(healthBar);

		// redBar
		const redBar = this.scene.add.rectangle(0, 0, this.body.width, 1);
		redBar.setOrigin(0.5, 0.5);
		redBar.setName("max_health")
		redBar.isFilled = true;
		redBar.fillColor = 14358295;
		healthBar.add(redBar);

		// whiteBar
		const whiteBar = this.scene.add.rectangle(0, 0, this.body.width, 1);
		whiteBar.setOrigin(0.5, 0.5);
		whiteBar.setName("health");
		whiteBar.isFilled = true;
		healthBar.add(whiteBar);

		this.healthBar = healthBar;
	}

	destroy(fromScene?: boolean): void {
		this.main.destroy(true);
		this.shadow.destroy(true);
		this.removeAllListeners();
		super.destroy(fromScene);
	}

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
