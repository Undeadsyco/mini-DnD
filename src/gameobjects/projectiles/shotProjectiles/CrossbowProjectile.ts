
// You can write more code here

/* START OF COMPILED CODE */

import ShotProjectile, { projectileFrames } from "./ShotProjectile";
/* START-USER-IMPORTS */
/* END-USER-IMPORTS */

export default class CrossbowProjectile extends ShotProjectile {

	constructor(scene: Phaser.Scene, x?: number, y?: number, texture?: string, frame?: number | string) {
		super(scene, x ?? 0, y ?? 0, texture, frame);

		// this (prefab fields)
		this.textureO = { "key": "crossbow_projectile" };

		/* START-USER-CTR-CODE */
		// Write your code here.
		/* END-USER-CTR-CODE */
	}

	/* START-USER-CODE */

	// Write your code here.

	protected override adjustPosition(): { x: number, y: number } {
		let { x, y } = { x: this.x, y: this.y };
		switch (this.direction) {
			case "up":
				y -= 2;
				break;
			case "right":
				x += 1;
				break;
			case "down":
				y += 1;
				break;
			case "left":
				x -= 1;
				break;
			case "up_right":
				y -= 2;
				break;
			case "down_right":
				y += 1;
				break;
			case "down_left":
				y += 1;
				break;
			case "up_left":
				y -= 2;
				break;
		}
		return { x, y };
	}

	override getTexture(): { key: string, frame: number } {
		return ({
			key: this.textureO.key,
			frame: projectileFrames[this.direction]
		})
	}

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
