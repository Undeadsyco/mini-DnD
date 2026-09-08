
// You can write more code here

/* START OF COMPILED CODE */

import { ScriptNode } from "@phaserjs/editor-scripts-base";
/* START-USER-IMPORTS */
import { createWorld, query, } from "bitecs";
import Level from "../../scenes/Level";
/* END-USER-IMPORTS */

export default class TextureSystem extends ScriptNode {

	constructor(parent: ScriptNode | Phaser.GameObjects.GameObject | Phaser.Scene) {
		super(parent);

		/* START-USER-CTR-CODE */
		// Write your code here.
		/* END-USER-CTR-CODE */
	}

	/* START-USER-CODE */

	// Write your code here.

	override get scene(): Level { return super.scene as Level; }

	private system() {
		const world = this.scene.getWorld()
		const { Texture } = world.components;

		for (const eid of query(world, [Texture])) {
			Texture.main[eid] 
		}
	}

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
