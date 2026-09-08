
// You can write more code here
export type SwingWeapons = ("flail" | "whip");

/* START OF COMPILED CODE */

import WeaponManager from "./WeaponManager";
import { ScriptNode } from "@phaserjs/editor-scripts-base";
/* START-USER-IMPORTS */
import { getDirections, mapDirVariants } from "../../utils";
import { WeaponConfig } from "./WeaponManager";
/* END-USER-IMPORTS */

export default class Swing extends WeaponManager {

	constructor(parent: ScriptNode | Phaser.GameObjects.GameObject | Phaser.Scene) {
		super(parent);

		/* START-USER-CTR-CODE */
		// Write your code here.

		/* END-USER-CTR-CODE */
	}

	/* START-USER-CODE */

	// Write your code here.
	override weapon: SwingWeapons = "flail";

	override init({ weapon }: WeaponConfig & { weapon: SwingWeapons; }): this {
		super.init({ weapon });
		return this;
	}

	public override handleAttack(): void {
		this.attackDirections = "octilinear";
		this.creatureKey = `base_${this.gameObject.species}_basic_attack_swing`;
		this.animKeys = [`${this.weapon}_attack`];
		super.handleAttack();
	}

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
