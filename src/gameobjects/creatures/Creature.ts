
// You can write more code here


/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
import { AnimationCallback } from "../../../types";
/* END-USER-IMPORTS */

export default interface Creature {

	body: Phaser.Physics.Arcade.Body;
}

export default class Creature extends Phaser.GameObjects.Container {

	constructor(scene: Phaser.Scene, x?: number, y?: number) {
		super(scene, x ?? 0, y ?? 0);

		scene.physics.add.existing(this, false);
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

		// healthBar
		const healthBar = scene.add.container(0, -5);
		this.add(healthBar);

		// redBar
		const redBar = scene.add.rectangle(-4, -1, 8, 1);
		redBar.setOrigin(0, 0);
		redBar.isFilled = true;
		redBar.fillColor = 14358295;
		healthBar.add(redBar);

		// whiteBar
		const whiteBar = scene.add.rectangle(-4, -1, 8, 1);
		whiteBar.setOrigin(0, 0);
		whiteBar.isFilled = true;
		healthBar.add(whiteBar);

		this.main = main;
		this.shadow = shadow;
		this.healthBar = healthBar;

		/* START-USER-CTR-CODE */
		// Write your code here.
		/* END-USER-CTR-CODE */
	}

	public main: Phaser.GameObjects.Sprite;
	public shadow: Phaser.GameObjects.Sprite;
	private healthBar: Phaser.GameObjects.Container;
	public maxHealth: number = 20;
	public health: number = 15;

	/* START-USER-CODE */

	// Write your code here.

	public effects = new Phaser.GameObjects.Group(this.scene, [], {
		classType: Phaser.GameObjects.Sprite,
	});

	public getEffect(config: { textureKey: string, animKey?: string, complete?: AnimationCallback, update?: AnimationCallback }): Phaser.GameObjects.Sprite {
		const { textureKey, animKey, complete, update } = config;
		let effect: Phaser.GameObjects.Sprite = this.effects.getFirstDead(false);
		if (!effect) {
			effect = this.scene.add.sprite(0, 0, "_MISSING");
			this.effects.add(effect);
			this.add(effect);
		}

		effect
			.setData({ life: 0, lifespan: 5000 })
			.setTexture(textureKey)
			.setActive(true)
			.setVisible(true);
		if (animKey) effect.play(animKey);
		if (complete) effect.once(`animationcomplete-${animKey}`, complete);
		if (update) effect.on(`animationupdate`, update);

		return effect;
	}

	public removeEffect(sprite: Phaser.GameObjects.Sprite) {
		this.effects.killAndHide(sprite);
	}

	public getEffectByKey(key: string): Phaser.GameObjects.Sprite | undefined {
		return (this.effects.getChildren() as Phaser.GameObjects.Sprite[]).filter(effect => effect.texture.key === key)[0]
	}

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

	public adjustTimeScale() {
		this.main.anims.timeScale *= this.modifiers.attackSpeed;
		this.shadow.anims.timeScale *= this.modifiers.attackSpeed;
		this.effects.getChildren().forEach(effect => (effect as Phaser.GameObjects.Sprite).anims.timeScale *= this.modifiers.attackSpeed);
	}

	public resetTimeScale() {
		this.main.anims.timeScale *= 1;
		this.shadow.anims.timeScale *= 1;
		this.effects.getChildren().forEach(effect => (effect as Phaser.GameObjects.Sprite).anims.timeScale *= 1);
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
	}

	update(...args: any[]): void {
		if (this.effects.children.size > 5 && this.effects.countActive(false)) {
			this.effects.getMatching("active", false).forEach(effect => {
				if (effect.life >= effect.lifespan) {
					this.remove(effect);
					this.effects.remove(effect);
					effect.destroy();
				} else effect.life += this.scene.game.loop.delta
			});
		}
	}

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
