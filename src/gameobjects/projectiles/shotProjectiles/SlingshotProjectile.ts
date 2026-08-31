
// You can write more code here

/* START OF COMPILED CODE */

import ShotProjectile from "./ShotProjectile";
/* START-USER-IMPORTS */
/* END-USER-IMPORTS */

export default class SlingshotProjectile extends ShotProjectile {

	constructor(scene: Phaser.Scene, x?: number, y?: number, texture?: string, frame?: number | string) {
		super(scene, x ?? 0, y ?? 0, texture, frame);

		// this (prefab fields)
		this.textureO = {"key":"slingshot_prjectile_orthagonal"};
		this.textureD = {"key":"slingshot_projectile_diagonal"};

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
				y -= 9;
				break;
			case "right":
				x += 13;
				break;
			case "down":
				y += 13;
				break;
			case "left":
				x -= 13;
				break;
			case "up_right":
				y -= 15, x += 15;
				break;
			case "down_right":
				y += 15, x += 15;
				break;
			case "down_left":
				y += 15, x -= 15;
				break;
			case "up_left":
				y -= 15, x -= 15;
				break;
		}
		return { x, y };
	}

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
