
// You can write more code here
export type ShotWeapons = ("bow" | "crossbow" | "slingshot");

/* START OF COMPILED CODE */

import WeaponManager from "./WeaponManager";
import { ScriptNode } from "@phaserjs/editor-scripts-base";
import ProjectileManager from "../scenes/projectileManager/ProjectileManager";
/* START-USER-IMPORTS */
import Projectile from "../../gameobjects/projectiles/Projectile";
import { BowProjectile, CrossbowProjectile, SlingshotProjectile } from "../../gameobjects/projectiles/shotProjectiles";
import { WeaponConfig } from "./WeaponManager";
import { getDirections } from "../../utils";
import { isDiagonal, isShort } from "../../../types";
/* END-USER-IMPORTS */

export default class Shot extends WeaponManager {

	constructor(parent: ScriptNode | Phaser.GameObjects.GameObject | Phaser.Scene) {
		super(parent);

		// projectileManager
		const projectileManager = new ProjectileManager(this);

		this.projectileManager = projectileManager;

		/* START-USER-CTR-CODE */
		// Write your code here.
		
		this.projectileManager.setMaxSize(20);

		/* END-USER-CTR-CODE */
	}

	private projectileManager: ProjectileManager;
	public projectileD: { key: string, frame?: string | number } = { "key": "bow_projectile_diagonal" };
	public projectileO: { key: string, frame?: string | number } = { "key": "bow_projectile_orthagonal" };

	/* START-USER-CODE */

	// Write your code here.
	override weapon: ShotWeapons = "bow";
	projectile!: typeof Projectile;

	override init({ weapon }: WeaponConfig & { weapon: ShotWeapons; }): this {
		super.init({ weapon });
		this.setProjectile();
		return this;
	}

	override handleAttack(): void {
		const direction = getDirections[this.weapon === "crossbow" ? "orthagonal" : "octilinear"](this.gameObject.radians);
		this.attackDirections = this.weapon === "crossbow" ? "orthagonal" : "octilinear";

		this.creatureKey = `base_${this.gameObject.species}_basic_attack_shot_${direction}`;

		this.foregroundConfig.animKey = `${this.weapon}_attack_f_${direction}`;
		this.foregroundConfig.update = (anim, frame, sprite) => {
			if ((anim.key.includes("crossbow") && frame.index === 5) || (!anim.key.includes("crossbow") && frame.index === 6)) {
				this.projectileManager.createOne();
				sprite.off("animationupdate")
			}
		}

		if (this.weapon !== "crossbow" && !(this.weapon === "slingshot" && isDiagonal(direction))) {
			if (isShort(this.gameObject.species)) this.backgroundConfig.animKey = `${this.weapon}_attack_b_short_${direction}`;
			else this.backgroundConfig.animKey = `${this.weapon}_attack_b_tall_${direction}`;
		} else this.backgroundConfig.animKey = `${this.weapon}_attack_b_${direction}`

		super.handleAttack();
	}

	setProjectile() {
		switch (this.weapon) {
			// case "bow": {
			// 	this.projectileManager.setProjectile(BowProjectile);
			// 	break;
			// }
			// case "crossbow": {
			// 	this.projectileManager.setProjectile(CrossbowProjectile);
			// 	break;
			// }
			// case "slingshot": {
			// 	this.projectileManager.setProjectile(SlingshotProjectile);
			// 	break;
			// }
		}
	}

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
