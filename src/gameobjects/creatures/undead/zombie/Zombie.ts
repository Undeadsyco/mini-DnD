
// You can write more code here

/* START OF COMPILED CODE */

import Creature from "../../Creature";
/* START-USER-IMPORTS */
import { getDirections, mapDirVariants } from "../../../../utils";
import { directionRadians, directions } from "../../../../../types";
/* END-USER-IMPORTS */

export default class Zombie extends Creature {

	constructor(scene: Phaser.Scene, x?: number, y?: number) {
		super(scene, x ?? 0, y ?? 0);

		this.body.setOffset(-4, -3);
		this.body.setSize(5, 6, false);
		this.main.setTexture("zombie_anim_textures", "zombie_basic_idle_01.png");
		this.shadow.setTexture("zombie_anim_textures", "zombie_basic_idle_shadow_01.png");

		/* START-USER-CTR-CODE */
		// Write your code here.

		this.main.play("zombie_basic_idle");
		this.shadow.play("zombie_basic_idle_shadow");

		this.loopInterval = setInterval(() => {
			// const random = Math.round(Math.random() * 2);
			const random = Math.round(Math.random() * 2);
			if (this.main.anims.isPlaying && this.main.anims.currentAnim!.key.includes("dmg")) {

			} else {
				if (random === 0) {
					const randomRadians = parseFloat(((Math.floor(Math.random() * 9) - 4) * (Math.PI / 4)).toFixed(2));
					const direction: directions = getDirections.octilinear(randomRadians);
					const radians = directionRadians[direction];
					this.emit("walk", radians);
				} else {
					this.main.anims.currentAnim?.key.includes("walk") && this.emit("idle");
				}
			}
		}, 2000);

		/* END-USER-CTR-CODE */
	}

	/* START-USER-CODE */

	// Write your code here.

	private loopInterval: number | undefined;

	override handleIdle() {
		super.handleIdle();
		this.main.play("zombie_basic_idle");
		this.shadow.play("zombie_basic_idle_shadow");
	}

	override handleWalk(radians: number) {
		super.handleWalk(radians);
		this.main.play(`zombie_basic_walk_${getDirections.diagonal(this.radians)}`);
		this.shadow.play(`zombie_basic_walk_${getDirections.diagonal(this.radians)}_shadow`);
	}

	override handleDamage() {
		this.state = "damaged";
		this.main.play(`zombie_basic_dmg_${getDirections.diagonal(this.radians)}`);
		this.shadow.play(`zombie_basic_dmg_${getDirections.diagonal(this.radians)}_shadow`);
		this.updateHealth(-20);
	}

	override handleDeath() {
		if (this.loopInterval) clearInterval(this.loopInterval);
		this.main.play(`zombie_basic_die`);
		this.shadow.play(`zombie_basic_die_shadow`);
	}

	protected override initEvents(): void {
		super.initEvents();
		mapDirVariants((dir) => {
			this.main.on(
				`animationcomplete-zombie_basic_dmg_${dir}`,
				() => this.emit("idle")
			)
		});
		this.main.once("animationcomplete-zombie_basic_die", () => {
			console.log("destroy zombie")
			this.destroy(true)
		});
	}

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
