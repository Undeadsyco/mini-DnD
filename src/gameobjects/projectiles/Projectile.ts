
// You can write more code here

/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
import { getDirections } from "../../utils";
import { directions } from "../../../types";
import Creature from "../creatures/Creature";
/* END-USER-IMPORTS */

export default interface Projectile {

	body: Phaser.Physics.Arcade.Body;
}

export default class Projectile extends Phaser.Physics.Arcade.Sprite {

	constructor(scene: Phaser.Scene, x?: number, y?: number, texture?: string, frame?: number | string) {
		super(scene, x ?? 0, y ?? 0, texture || "__DEFAULT", frame);

		scene.physics.add.existing(this, false);
		this.body.setSize(32, 32, false);

		/* START-USER-CTR-CODE */
		// Write your code here.
		/* END-USER-CTR-CODE */

		// custom definition props
		this.direction = "right";
	}

	public speed: number = 0;
	public parent!: Creature;
	public life: number = 0;
	public lifespan: number = 10000;
	public group!: Phaser.GameObjects.Group;

	/* START-USER-CODE */

	// Write your code here.

	public direction!: directions;

	init(parent: Creature): this {
		this.setPosition(parent.x, parent.y);
		this.direction = getDirections["octilinear"](parent.radians);
		this.parent = parent;

		return this;
	}

	kill() {
		this.setVisible(false);
		this.setActive(false);
	}

	update(...args: any[]): void {
		super.update();
		if (!this.active) {
			if (this.life >= this.lifespan) this.destroy();
			else this.life += this.scene.game.loop.delta;
		}
	}

	destroy(fromScene?: boolean): void {
		this.scene.events.emit("remove_projectile", this);
		super.destroy(fromScene);
	}
	/* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
