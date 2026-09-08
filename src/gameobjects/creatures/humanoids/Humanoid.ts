
// You can write more code here
const isWeapon = (attack: any): attack is WeaponManager => (
	"weapon" in attack
)

/* START OF COMPILED CODE */

import Creature from "../Creature";
/* START-USER-IMPORTS */
import {
	AttackManager,
	ShotManager,
	SlashManager,
	SwingManager,
	ThrustManager,
	TwohandedManager,
	WeaponManager
} from "../../../scripts/weapons";
import { weapons } from "../../../scripts/weapons/WeaponManager";
import { getDirections, mapDirVariants } from "../../../utils";
import Level from "../../../scenes/Level";
/* END-USER-IMPORTS */

export default class Humanoid extends Creature {

	constructor(scene: Phaser.Scene, x?: number, y?: number) {
		super(scene, x ?? 0, y ?? 0);

		this.body.setOffset(-3, -2);
		this.body.setSize(5, 5, false);
		this.main.setTexture("base_dawrf_anims", "base_dwarf_idle_down_right_01.png");
		this.shadow.setTexture("base_dawrf_anims", "base_dwarf_idle_down_right_shadow_01.png");

		/* START-USER-CTR-CODE */
		// Write your code here.

		this.init();

		const random = Math.round(Math.random() * 5);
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

		this.main.play(`base_${this.species}_idle_${getDirections.diagonal(this.radians)}`);

		/* END-USER-CTR-CODE */
	}

	public species: "dwarf"|"elf"|"goblin"|"halfling"|"human"|"orc" = "dwarf";

	/* START-USER-CODE */

	// Write your code here.

	public weapon?: WeaponManager;
	public range: number = 5;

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
		const size = direction === "left" || direction === "right" ? { w: this.range, h: this.body.height } : { w: this.body.width, h: this.range }
		const offset = direction === "left" || direction === "right"
			? { x: 16 + (direction === "right" ? (this.body.width * 0.5) : -(this.body.width + 2)), y: 14 }
			: { x: 13, y: 16 + (direction === "down" ? (this.body.height * 0.5 + 1) : -(this.body.height + 1)) }

		this.main.play(`base_${this.species}_unarmed_attack_${type}_${direction}`);
		this.shadow.play(`base_${this.species}_unarmed_attack_${type}_${direction}_shadow`);

		this.scene.events.emit("add_effects", [
			{
				textureKey: "weapon_anim_textures",
				animKey: `${type}_attack_f_${direction}`,
				complete: (anim: Phaser.Animations.Animation, frame: Phaser.Animations.AnimationFrame, sprite: Phaser.GameObjects.Sprite) => {
					this.resetTimescale();
					this.scene.events.emit("disable_effect", sprite)
					this.emit("enable_btn", { btn: "attack" });
				},
				body: { size, offset },
				overlap: {
					creatures: {
						name: "player_attack_overlap",
						callback: (attack: any, creature: any) => {
							if ((<Creature>creature).state !== "damaged") creature.emit("damage");
							attack.once(`animationcomplete-${attack.anims.currentAnim?.key}`, () => (<Creature>creature).state = "passive")
						}
					}
				}
			},
			{
				textureKey: "weapon_anim_textures",
				animKey: `${type}_attack_b_${direction}`,
				sendToBack: true,
				complete: (anim: Phaser.Animations.Animation, frame: Phaser.Animations.AnimationFrame, sprite: Phaser.GameObjects.Sprite) => {

					this.scene.events.emit("disable_effect", sprite)
					this.emit("enable_btn", { btn: "attack" });
				},
			}
		], this);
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

	protected initEvents() {
		super.initEvents();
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
