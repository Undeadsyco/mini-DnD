
// You can write more code here
export type ThrustWeapons = "spear" | "pitchfork";

/* START OF COMPILED CODE */

import WeaponManager from "./WeaponManager";
import { ScriptNode } from "@phaserjs/editor-scripts-base";
/* START-USER-IMPORTS */
import { getDirections, mapDirVariants } from "../../utils";
import { WeaponConfig } from "./WeaponManager";
/* END-USER-IMPORTS */

export default class Thrust extends WeaponManager {

	constructor(parent: ScriptNode | Phaser.GameObjects.GameObject | Phaser.Scene) {
		super(parent);

		/* START-USER-CTR-CODE */
		// Write your code here.

		this.chargeable = true;
		
		/* END-USER-CTR-CODE */
	}

	/* START-USER-CODE */

	// Write your code here.

	override weapon: ThrustWeapons = "spear";

	override init({ weapon }: WeaponConfig & { weapon: ThrustWeapons; }): this {
		super.init({ weapon });
		return this;
	}

	public override handleAttack(): void {
		const direction = getDirections["octilinear"](this.gameObject.radians)
		this.creatureKey = `base_${this.gameObject.species}_basic_attack_thrust_${direction}`;
		this.foregroundConfig.textureKey = `${this.weapon}_attack_basic_f`;
		this.foregroundConfig.animKey = `${this.foregroundConfig.textureKey}_${direction}`
		this.backgroundConfig.textureKey = `${this.weapon}_attack_basic_b`;

		super.handleAttack();
	}

	public override handleChargedAttack(): void {
		this.attackDirections = "orthagonal";
		const direction = getDirections["octilinear"](this.gameObject.radians)
		this.creatureKey = `base_${this.gameObject.species}_charged_attack_thrust_${direction}`;
		this.foregroundConfig.textureKey = `${this.weapon}_attack_charged_f`;
		this.foregroundConfig.animKey = `${this.foregroundConfig.textureKey}_${direction}`
		this.backgroundConfig.textureKey = `${this.weapon}_attack_charged_b`;

		super.handleChargedAttack();
	}

	public override handleSuperAttack(): void {
		this.creatureKey = `base_${this.gameObject.species}_super_attack_thrust`;
		this.foregroundConfig.textureKey = `${this.weapon}_attack_charged_f`;
		this.foregroundConfig.animKey = `${this.weapon}_attack_super_f`
		this.backgroundConfig.textureKey = `${this.weapon}_attack_charged_b`;

		super.handleSuperAttack();
	}

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
