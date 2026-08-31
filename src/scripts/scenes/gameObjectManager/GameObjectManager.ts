
// You can write more code here\
export type GameObjectConfig = { x: number, y: number, texture: string, frame?: string | number }
// type ManyConfig = { configs: Config[] | undefined, amount: number | undefined }

/* START OF COMPILED CODE */

import { ScriptNode } from "@phaserjs/editor-scripts-base";
/* START-USER-IMPORTS */
import Creature from "../../../gameobjects/creatures/Creature";
/* END-USER-IMPORTS */

export default class GameObjectManager extends ScriptNode {

	constructor(parent: ScriptNode | Phaser.GameObjects.GameObject | Phaser.Scene) {
		super(parent);

		/* START-USER-CTR-CODE */
		// Write your code here.
		/* END-USER-CTR-CODE */
	}

	public group: Phaser.GameObjects.Group = new Phaser.GameObjects.Group(this.scene, [], { classType: Phaser.Physics.Arcade.Sprite });

	/* START-USER-CODE */

	// Write your code here.

	setMaxSize(size: number) {
		this.group.maxSize = size;
	}

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
