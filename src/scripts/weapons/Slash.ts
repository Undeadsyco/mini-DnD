
// You can write more code here
export type SlashWeapons = ("axe" | "dagger" | "sword");

/* START OF COMPILED CODE */

import WeaponManager from "./WeaponManager";
import { ScriptNode } from "@phaserjs/editor-scripts-base";
/* START-USER-IMPORTS */
import { getDirections, mapDirVariants } from "../../utils";
import { WeaponConfig } from "./WeaponManager"
/* END-USER-IMPORTS */

export default class Slash extends WeaponManager {

	constructor(parent: ScriptNode | Phaser.GameObjects.GameObject | Phaser.Scene) {
		super(parent);

		/* START-USER-CTR-CODE */
		// Write your code here.
		this.chargeable = true;
		/* END-USER-CTR-CODE */
	}

	/* START-USER-CODE */

	// Write your code here.
	override weapon: SlashWeapons = "axe";

	override init({ weapon }: WeaponConfig & { weapon: SlashWeapons; }): this {
		super.init({ weapon });
		return this;
	}

	override handleAttack() {
		this.attackDirections = "diagonal";
		this.creatureKey = `base_${this.gameObject.species}_basic_attack_slash`;
		this.foregroundConfig.key = `${this.weapon}_attack_basic_f`;
		this.backgroundConfig.key = `${this.weapon}_attack_basic_b`;
		super.handleAttack();
	}

	override handleChargedAttack() {
		this.attackDirections = "diagonal";
		this.creatureKey = `base_${this.gameObject.species}_charged_attack_slash`;
		this.foregroundConfig.key = `${this.weapon}_attack_charged_f`;
		this.backgroundConfig.key = `${this.weapon}_attack_charged_b`;
		super.handleChargedAttack();
	}

	override handleSuperAttack(): void {
		this.creatureKey = `base_${this.gameObject.species}_super_attack_slash`;
		this.foregroundConfig.key = `${this.weapon}_attack_charged_f`;
		this.backgroundConfig.key = `${this.weapon}_attack_charged_b`;
		super.handleSuperAttack();
	}

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
