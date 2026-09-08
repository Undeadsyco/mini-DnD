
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
		this.scene.events.emit("add_effects", [{
			textureKey: `${this.weapon}_charged_attack_effect`,
			animKey: `${this.weapon}_charged_attack_effect_${direction}`,
			complete: (_: Phaser.Animations.Animation, __: Phaser.Animations.AnimationFrame, sprite: Phaser.GameObjects.Sprite) => (
				this.scene.events.emit("disable_effect", sprite)
			)
		}]);
	}

	public override handleAttack(): void {
		const direction = getDirections['diagonal'](this.gameObject.radians);
		this.creatureKey = `base_${this.gameObject.species}_basic_attack_twohanded_${direction}`;
		this.foregroundConfig.textureKey = `${this.weapon}_attack_basic_f`;
		this.foregroundConfig.animKey = `${this.foregroundConfig.textureKey}_${direction}`;
		this.backgroundConfig.textureKey = `${this.weapon}_attack_basic_b`;
		this.backgroundConfig.animKey = `${this.backgroundConfig.textureKey}_${direction}`;
		super.handleAttack();
	}

	public override handleChargedAttack(): void {
		const direction = getDirections["orthagonal"](this.gameObject.radians);
		this.creatureKey = `base_${this.gameObject.species}_charged_attack_twohanded_${direction}`;
		this.foregroundConfig.textureKey = `${this.weapon}_attack_charged_f`;
		this.foregroundConfig.animKey = `${this.foregroundConfig.textureKey}_${direction}`;
		this.foregroundConfig.update = (anim, frame) => {
			if (anim.key.includes("charged") && frame.index === 5)
				this.createShockwave(getDirections["orthagonal"](this.gameObject.radians));
		}
		this.backgroundConfig.textureKey = `${this.weapon}_attack_charged_b`;
		this.backgroundConfig.animKey = `${this.backgroundConfig.textureKey}_${direction}`;
		super.handleChargedAttack();
	}

	public override handleSuperAttack(): void {
		this.creatureKey = `base_${this.gameObject.species}_super_attack_twohanded`;
		this.foregroundConfig.textureKey = `${this.weapon}_attack_charged_f`;
		this.foregroundConfig.animKey = `${this.weapon}_attack_super_f`;
		this.foregroundConfig.update = (anim, frame) => {
			if (anim.key.includes("super")) {
				if (frame.index === 5) this.createShockwave("right");
				if (frame.index === 15) this.createShockwave("left");
				if (frame.index === 25) this.createShockwave("down");
				if (frame.index === 35) this.createShockwave("up");
			}
		}
		this.backgroundConfig.textureKey = `${this.weapon}_attack_charged_b`;
		this.foregroundConfig.animKey = `${this.weapon}_attack_super_b`;
		super.handleSuperAttack();
	}

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
