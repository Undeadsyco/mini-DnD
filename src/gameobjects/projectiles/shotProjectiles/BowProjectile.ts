
// You can write more code here

/* START OF COMPILED CODE */

import ShotProjectile from "./ShotProjectile";
/* START-USER-IMPORTS */
import Creature from "../../creatures/Creature";
/* END-USER-IMPORTS */

export default class BowProjectile extends ShotProjectile {

	constructor(scene: Phaser.Scene, x?: number, y?: number, texture?: string, frame?: number | string) {
		super(scene, x ?? 0, y ?? 0, texture, frame);

		// this (prefab fields)
		this.textureO = { "key": "bow_projectile_orthagonal" };
		this.textureD = { "key": "bow_projectile_diagonal" };

		/* START-USER-CTR-CODE */
		// Write your code here.
		/* END-USER-CTR-CODE */
	}

	/* START-USER-CODE */

	// Write your code here.

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
