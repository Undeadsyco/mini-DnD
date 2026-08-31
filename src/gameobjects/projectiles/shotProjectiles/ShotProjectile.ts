
// You can write more code here
export const projectileFrames: directional<number> = {
	right: 5,
	down_right: 8,
	down: 7,
	down_left: 6,
	left: 3,
	up_left: 0,
	up: 1,
	up_right: 2,
}

/* START OF COMPILED CODE */

import Projectile from "../Projectile";
/* START-USER-IMPORTS */
import Creature from "../../creatures/Creature";
import { directional, directionVelocities, isOrthagonal } from "../../../../types";
/* END-USER-IMPORTS */

export default class ShotProjectile extends Projectile {

	constructor(scene: Phaser.Scene, x?: number, y?: number, texture?: string, frame?: number | string) {
		super(scene, x ?? 0, y ?? 0, texture, frame);

		// this (prefab fields)
		this.speed = 120;

		/* START-USER-CTR-CODE */
		// Write your code here.
		/* END-USER-CTR-CODE */
	}

	public textureO!: { key: string, frame?: string | number };
	public textureD!: { key: string, frame?: string | number };

	/* START-USER-CODE */

	// Write your code here.

	init(parent: Creature): this {
		super.init(parent);

		const { x: newX, y: newY } = this.adjustPosition();
		const { key, frame } = this.getTexture();

		return this.setPosition(newX, newY)
			.setTexture(key, frame)
			.setVelocity();
	}

	protected adjustPosition(): { x: number, y: number } {
		let { x, y } = { x: this.x, y: this.y };
		switch (this.direction) {
			case "up":
				y -= 13;
				break;
			case "right":
				y += 1, x += 13;
				break;
			case "down":
				y += 13;
				break;
			case "left":
				y += 1, x -= 13;
				break;
			case "up_right":
				y -= 13, x += 13;
				break;
			case "down_right":
				y += 13, x += 13;
				break;
			case "down_left":
				y += 13, x -= 13;
				break;
			case "up_left":
				y -= 13, x -= 13;
				break;
		}
		return { x, y };
	}

	getTexture(): { key: string, frame: number } {
		return ({
			key: isOrthagonal(this.direction) ? this.textureO.key : this.textureD.key,
			frame: projectileFrames[this.direction]
		})
	}

	override setVelocity(): this {
		return super.setVelocity(this.speed * directionVelocities[this.direction].x, this.speed * directionVelocities[this.direction].y)
	}

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
