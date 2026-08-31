
// You can write more code here

/* START OF COMPILED CODE */

import Creature from "../Creature";
/* START-USER-IMPORTS */
import {
	ShotManager,
	SlashManager,
	SwingManager,
	ThrustManager,
	TwohandedManager,
	WeaponManager
} from "../../../scripts/weapons";
import { weapons } from "../../../scripts/weapons/WeaponManager";
import { getDirections, mapDirVariants } from "../../../utils";
/* END-USER-IMPORTS */

export default class Humanoid extends Creature {

	constructor(scene: Phaser.Scene, x?: number, y?: number) {
		super(scene, x ?? 0, y ?? 0);

		/* START-USER-CTR-CODE */
		// Write your code here.

		const random = Math.round(Math.random() * 5);
		console.log(random);
		switch (random) {
			case 0:
				this.species = "dwarf";
				break;
			case 1:
				this.species = "elf";
				break;
			case 2:
				this.species = "goblin";
				break;
			case 3:
				this.species = "halfling";
				break;
			case 4:
				this.species = "human";
				break;
			case 5:
				this.species = "orc";
				break;
		}

		this.initEvents();

		/* END-USER-CTR-CODE */
	}

	public species: "dwarf" | "elf" | "goblin" | "halfling" | "human" | "orc" = "dwarf";

	/* START-USER-CODE */

	// Write your code here.

	public weapon?: WeaponManager;

	override handleWalk(radians: number): void {
		super.handleWalk(radians);
		const direction = getDirections.diagonal(this.radians);
		this.main.play(`base_${this.species}_walk_${direction}`);
		this.shadow.play(`base_${this.species}_walk_${direction}_shadow`);
	}

	override handleIdle() {
		super.handleIdle();
		const direction = getDirections.diagonal(this.radians);
		this.main.play(`base_${this.species}_idle_${direction}`);
		this.shadow.play(`base_${this.species}_idle_${direction}_shadow`);
	}

	public handleJump() {
		const direction = getDirections.diagonal(this.radians);
		this.main.play(`base_${this.species}_jump_${direction}`);
		this.shadow.play(`base_${this.species}_jump_${direction}_shadow`);
	}

	public handleAttack() {
		const type = Math.round(Math.random()) === 0 ? "punch" : "kick";
		const direction = getDirections["orthagonal"](this.radians);
		this.main.play(`base_${this.species}_unarmed_attack_${type}_${direction}`);
		this.shadow.play(`base_${this.species}_unarmed_attack_${type}_${direction}_shadow`);
		this.getEffect({
			textureKey: `${type}_attack_f`,
			animKey: `${type}_attack_f_${direction}`,
			complete: (_, __, sprite) => {
				this.removeEffect(sprite);
				this.emit("enable_btn", { btn: "attack" });
			}
		});
		this.sendToBack(this.getEffect({
			textureKey: `${type}_attack_b`,
			animKey: `${type}_attack_b_${direction}`,
			complete: (_, __, sprite) => {
				this.removeEffect(sprite);
			}
		}));
	}

	public equipWeapon(weapon: weapons) {
		if (this.weapon) this.unequipWeapon();

		switch (weapon) {
			case "axe":
			case "dagger":
			case "sword":
				this.weapon = new SlashManager(this);
				break;
			case "bow":
			case "crossbow":
			case "slingshot":
				this.weapon = new ShotManager(this);
				break;
			case "flail":
			case "whip":
				this.weapon = new SwingManager(this);
				break;
			case "spear":
			case "pitchfork":
				this.weapon = new ThrustManager(this);
				break;
			case "longsword":
			case "waraxe":
				this.weapon = new TwohandedManager(this);
				break;
		}

		this.weapon.init({ weapon });
	}

	public unequipWeapon() {
		if (this.weapon) {
			this.weapon.unequiped();
			this.weapon = undefined;
		}
	}

	private initEvents() {
		mapDirVariants((direction) => {
			this.main.on(
				`animationcomplete-base_${this.species}_jump_${direction}`,
				() => this.emit("enable_btn", { btn: "jump" }),
				this
			)
		}, "diagonal");
	}

	destroy(fromScene?: boolean): void {
		mapDirVariants((direction) => {
			this.main.off(`animationcomplete-base_${this.species}_jump_${direction}`)
		}, "diagonal")
	}

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
