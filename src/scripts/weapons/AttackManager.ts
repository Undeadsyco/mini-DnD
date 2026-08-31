
// You can write more code here
export type Sprites = Record<("main" | "shadow" | "foreground" | "background"), Phaser.GameObjects.Sprite>;
export type Config = {
	main: Phaser.GameObjects.Sprite;
	shadow: Phaser.GameObjects.Sprite;
	attackSpeed?: number;
};
export type modifiers = ("attackSpeed" | WeaponModifiers)

/* START OF COMPILED CODE */

import { ScriptNode } from "@phaserjs/editor-scripts-base";
/* START-USER-IMPORTS */
import Player from "../../gameobjects/creatures/Player";
import Level from "../../scenes/Level";
import { WeaponModifiers } from "./WeaponManager";
import { getDirections, mapDirVariants } from "../../utils";
/* END-USER-IMPORTS */

export default class AttackManager extends ScriptNode {

	constructor(parent: ScriptNode | Phaser.GameObjects.GameObject | Phaser.Scene) {
		super(parent);

		/* START-USER-CTR-CODE */
		// Write your code here.
		/* END-USER-CTR-CODE */
	}

	public sprites!: Sprites;

	/* START-USER-CODE */

	// Write your code here.

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
