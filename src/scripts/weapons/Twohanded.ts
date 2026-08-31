
// You can write more code here
export type TwohandedWeapons = ("longsword" | "waraxe");

/* START OF COMPILED CODE */

import WeaponManager, { weapons } from "./WeaponManager";
import { ScriptNode } from "@phaserjs/editor-scripts-base";
/* START-USER-IMPORTS */
import { getDirections, mapDirVariants } from "../../utils";
import { Config, Sprites } from "./AttackManager";
import { orthagonal } from "../../../types";
/* END-USER-IMPORTS */

export default class Twohanded extends WeaponManager {

	constructor(parent: ScriptNode | Phaser.GameObjects.GameObject | Phaser.Scene) {
		super(parent);

		/* START-USER-CTR-CODE */
		// Write your code here.
		this.chargeable = true;
		/* END-USER-CTR-CODE */
	}

	/* START-USER-CODE */

	// Write your code here.
	override weapon: TwohandedWeapons = "longsword";

	override init({ weapon }: Config & { weapon: TwohandedWeapons; }): this {
		super.init({ weapon });
		return this;
	}

	private createShockwave(direction: orthagonal) {
		this.gameObject.getEffect({
			textureKey: `${this.weapon}_charged_attack_effect`,
			animKey: `${this.weapon}_charged_attack_effect_${direction}`,
			complete: (_, __, sprite) => this.gameObject.removeEffect(sprite)
		});
	}

	public override handleAttack(): void {
		this.attackDirections = "diagonal";
		this.creatureKey = `base_${this.gameObject.species}_basic_attack_twohanded`;
		this.foregroundConfig.key = `${this.weapon}_attack_basic_f`;
		this.backgroundConfig.key = `${this.weapon}_attack_basic_b`;
		super.handleAttack();
	}

	public override handleChargedAttack(): void {
		this.attackDirections = "orthagonal";
		this.creatureKey = `base_${this.gameObject.species}_charged_attack_twohanded`;
		this.foregroundConfig.key = `${this.weapon}_attack_charged_f`;
		this.foregroundConfig.update = (anim, frame) => {
			if (anim.key.includes("charged") && frame.index === 5)
				this.createShockwave(getDirections["orthagonal"](this.gameObject.radians));
		}
		this.backgroundConfig.key = `${this.weapon}_attack_charged_b`;
		super.handleChargedAttack();
	}

	public override handleSuperAttack(): void {
		this.creatureKey = `base_${this.gameObject.species}_super_attack_twohanded`;
		this.foregroundConfig.key = `${this.weapon}_attack_charged_f`;
		this.foregroundConfig.update = (anim, frame) => {
			if (anim.key.includes("super")) {
				if (frame.index === 5) this.createShockwave("right");
				if (frame.index === 15) this.createShockwave("left");
				if (frame.index === 25) this.createShockwave("down");
				if (frame.index === 35) this.createShockwave("up");
			}
		}
		this.backgroundConfig.key = `${this.weapon}_attack_charged_b`;
		super.handleSuperAttack();
	}

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
