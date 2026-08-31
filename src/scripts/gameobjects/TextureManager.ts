
// You can write more code here

/* START OF COMPILED CODE */

import { ScriptNode } from "@phaserjs/editor-scripts-base";
/* START-USER-IMPORTS */
import Player from "../../gameobjects/creatures/Player";
/* END-USER-IMPORTS */

export default class TextureManager extends ScriptNode {

	constructor(parent: ScriptNode | Phaser.GameObjects.GameObject | Phaser.Scene) {
		super(parent);

		/* START-USER-CTR-CODE */
		// Write your code here.
		/* END-USER-CTR-CODE */
	}

	public main!: Phaser.GameObjects.Sprite;
	public shadow!: Phaser.GameObjects.Sprite;

	/* START-USER-CODE */

	// Write your code here.

	override get gameObject(): Player {
		return super.gameObject as Player;
	}

	

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
