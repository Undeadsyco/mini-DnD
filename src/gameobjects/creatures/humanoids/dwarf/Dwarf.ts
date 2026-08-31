
// You can write more code here

/* START OF COMPILED CODE */

import Humanoid from "../Humanoid";
/* START-USER-IMPORTS */
/* END-USER-IMPORTS */

export default class Dwarf extends Humanoid {

	constructor(scene: Phaser.Scene, x?: number, y?: number) {
		super(scene, x ?? 0, y ?? 0);

		this.main.setTexture("base_dwarf_idle", 0);
		this.shadow.setTexture("base_dwarf_idle_shadow", 0);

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
