
// You can write more code here

/* START OF COMPILED CODE */

import Humanoid from "./humanoids/Humanoid";
import ControllerManager from "../../scripts/gameobjects/ControllerManager";
/* START-USER-IMPORTS */
/* END-USER-IMPORTS */

export default class Player extends Humanoid {

	constructor(scene: Phaser.Scene, x?: number, y?: number) {
		super(scene, x ?? 0, y ?? 0);

		this.body.setOffset(-3, -2);
		this.body.setSize(5, 5, false);
		this.shadow.visible = false;

		// controllerManager
		new ControllerManager(this);

		/* START-USER-CTR-CODE */
		// Write your code here.
		this.main.setTexture(`base_${this.species}_anims`, `base_${this.species}_idle_down_right_01.png`);
		this.shadow.setTexture(`base_${this.species}_anims`, `base_${this.species}_idle_down_right_shadow_01.png`);
		/* END-USER-CTR-CODE */
	}

	/* START-USER-CODE */

	// Write your code here.

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
