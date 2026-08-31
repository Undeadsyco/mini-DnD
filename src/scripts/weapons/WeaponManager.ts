
// You can write more code here
export type WeaponType = ("shot" | "slash" | "swing" | "thrust" | "twohanded");
export type weapons = ShotWeapons | SlashWeapons | SwingWeapons | ThrustWeapons | TwohandedWeapons;
export type WeaponModifiers = ("proficiency" | "chargespeed");
export type WeaponConfig = {
	weapon: weapons;
	proficiency?: number;
	chargeSpeed?: number;
	superInterval?: number;
	chargeInterval?: number;
}

/* START OF COMPILED CODE */

import { ScriptNode } from "@phaserjs/editor-scripts-base";
/* START-USER-IMPORTS */
import Level from "../../scenes/Level";
import Player from "../../gameobjects/creatures/Player";
import { SlashWeapons } from "./Slash";
import { ShotWeapons } from "./Shot";
import { SwingWeapons } from "./Swing";
import { ThrustWeapons } from "./Thrust";
import { TwohandedWeapons } from "./Twohanded";
import { AnimationCallback, MovementTypes } from "../../../types";
import { getDirections } from "../../utils";
/* END-USER-IMPORTS */

export default class WeaponManager extends ScriptNode {

	constructor(parent: ScriptNode | Phaser.GameObjects.GameObject | Phaser.Scene) {
		super(parent);

		/* START-USER-CTR-CODE */
		// Write your code here.
		/* END-USER-CTR-CODE */

		// custom definition props
		this.weapon = "axe";
	}

	/* START-USER-CODE */

	// Write your code here.
	protected attackDirections: MovementTypes = "octilinear";
	protected creatureKey!: string;

	protected foregroundConfig: { key: string, complete: AnimationCallback, update?: AnimationCallback } = {
		key: "",
		complete: (anim, frame, sprite) => {
			this.resetTimescale();
			this.gameObject.removeEffect(sprite);
			this.gameObject.emit("enable_btn", { btn: "attack" });
		}
	}
	protected backgroundConfig: { key: string, complete: AnimationCallback } = {
		key: "",
		complete: (anim, frame, sprite) => this.gameObject.removeEffect(sprite)
	}

	/** the weapon attack type */
	public weaponType!: WeaponType;
	/** the type of weapon this is. (ex. axe, bow, londsword) */
	public weapon: weapons;
	/** if this weapon type is able to be charged */
	public chargeable = false;
	/** If this weapon is being charged */
	public charging = false;
	/** The length of time this weapon has been charging */
	public chargeTimer = 0;
	/** If this weapons has been charged up */
	public charged = false;
	/** The amount of time this weapon must charge up before being charged */
	public chargeInterval = 1000;
	/** If this weapon has been super charged */
	public superCharged = false;
	/** The amount of time this weapon must charge up before being super charged*/
	public superInterval = 2500;
	public modifiers = {
		proficiency: 1,
		chargeSpeed: 1,
	}

	override get gameObject(): Player {
		return super.gameObject as Player;
	}

	override get scene(): Level {
		return super.scene as Level;
	}

	protected adjustTimescale() {
		this.gameObject.adjustTimeScale();
		// this.gameObject.main.anims.timeScale *= this.proficiency;
		// this.gameObject.shadow.anims.timeScale *= this.proficiency;
		// this.gameObject.effects.getChildren().forEach(effect => (effect as Phaser.GameObjects.Sprite).anims.timeScale *= this.proficiency);
	}

	protected resetTimescale() {

	}

	init({ weapon, proficiency, chargeSpeed, chargeInterval, superInterval }: WeaponConfig): this {
		this.weapon = weapon;
		// if (proficiency) this.setModifier("proficiency", proficiency);
		// if (chargeSpeed) this.chargeSpeed = chargeSpeed;
		// if (chargeInterval) this.chargeInterval = chargeInterval;
		// this.superInterval = superInterval ?? this.chargeInterval * 2.5;

		return this;
	}

	public handleAttack(): void {
		this.adjustTimescale();

		const direction = getDirections[this.attackDirections](this.gameObject.radians);

		this.gameObject.main.play(`${this.creatureKey}_${direction}`);
		this.gameObject.shadow.play(`${this.creatureKey}_${direction}_shadow`);
		this.gameObject.getEffect({
			textureKey: this.foregroundConfig.key,
			animKey: `${this.foregroundConfig.key}_${direction}`,
			complete: this.foregroundConfig.complete,
			update: this.foregroundConfig.update,
		});
		if (this.backgroundConfig.key) {
			this.gameObject.sendToBack(this.gameObject.getEffect({
				textureKey: this.backgroundConfig.key,
				animKey: `${this.backgroundConfig.key}_${direction}`,
				complete: this.backgroundConfig.complete
			}));
		}
	}

	public handleChargedAttack() {
		this.adjustTimescale();
		this.gameObject.removeEffect(this.gameObject.getEffectByKey(`${this.weapon}_charge`)!);

		const direction = getDirections[this.attackDirections](this.gameObject.radians);

		this.gameObject.main.play(`${this.creatureKey}_${direction}`);
		this.gameObject.shadow.play(`${this.creatureKey}_${direction}_shadow`);
		this.gameObject.getEffect({
			textureKey: this.foregroundConfig.key,
			animKey: `${this.foregroundConfig.key}_${direction}`,
			complete: (anim, frame, sprite) => {
				this.endChargeEffect();
				this.foregroundConfig.complete(anim, frame, sprite)
			},
			update: this.foregroundConfig.update,
		});
		if (this.backgroundConfig.key) {
			this.gameObject.sendToBack(this.gameObject.getEffect({
				textureKey: this.backgroundConfig.key,
				animKey: `${this.backgroundConfig.key}_${direction}`,
				complete: this.backgroundConfig.complete
			}));
		}
	}

	public handleSuperAttack() {

		this.adjustTimescale();

		this.gameObject.removeEffect(this.gameObject.getEffectByKey(`${this.weapon}_charge`)!);

		console.log(this.creatureKey)
		this.gameObject.main.play(this.creatureKey);
		this.gameObject.shadow.play(`${this.creatureKey}_shadow`);
		this.gameObject.getEffect({
			textureKey: this.foregroundConfig.key,
			animKey: `${this.weapon}_attack_super_f`,
			complete: (anim, frame, sprite) => {
				this.endChargeEffect();
				this.foregroundConfig.complete(anim, frame, sprite)
			},
			update: this.foregroundConfig.update,
		});
		if (this.backgroundConfig.key) {
			this.gameObject.sendToBack(this.gameObject.getEffect({
				textureKey: this.backgroundConfig.key,
				animKey: `${this.weapon}_attack_super_b`,
				complete: this.backgroundConfig.complete
			}));
		}
	}

	public endChargeEffect() {
		const base = this.gameObject.getEffectByKey("buff_base_hold_red"),
			effect = this.gameObject.getEffectByKey("buff_effect_hold_red");

		if (base) base.play("buff_base_end_blinking_red")
			.once("animationcomplete-buff_base_end_blinking_red", (_: any, __: any, sprite: Phaser.GameObjects.Sprite) => {
				this.gameObject.removeEffect(sprite);
			});

		if (effect) effect.play("buff_effect_end_blinking_red")
			.once("animationcomplete-buff_effect_end_blinking_red", (_: any, __: any, sprite: Phaser.GameObjects.Sprite) => {
				this.gameObject.removeEffect(sprite);
			});

		this.resetCharge();
	}

	public startCharging() {
		if (this.chargeable) {
			this.charging = true;
			this.gameObject.main.play(`base_${this.gameObject.species}_charge_start`);
			this.gameObject.shadow.play(`base_${this.gameObject.species}_charge_start_shadow`);
			this.gameObject.getEffect({
				textureKey: `${this.weapon}_charge`,
				animKey: `${this.weapon}_charge_start`, 
				complete: (_, __, sprite) => {
					this.gameObject.main.play(`base_${this.gameObject.species}_charge_hold`);
					this.gameObject.shadow.play(`base_${this.gameObject.species}_charge_hold_shadow`);
					sprite.play(`${this.weapon}_charge_hold`)
				}
			});
	}
}

	public stopCharging() {
	this.charging = false;
}

	public resetCharge() {
	this.chargeTimer = 0;
	this.charging = false;
	this.charged = false;
	this.superCharged = false;
	const effect = this.gameObject.getEffectByKey(`${this.weapon}_charge`);
	if (effect) this.gameObject.removeEffect(effect);
}

	private addChargedBase() {
	this.charged = true;
	this.gameObject.sendToBack(this.gameObject.getEffect({
		textureKey: "buff_base_hold_red",
		animKey: "buff_base_hold_red",
	}));
}

	private addChargedEffect() {
	this.superCharged = true;
	this.gameObject.bringToTop(this.gameObject.getEffect({
		textureKey: "buff_effect_hold_red",
		animKey: "buff_effect_hold_red",
	}));
}

update() {
	if (this.charging) {
		this.chargeTimer += (this.scene.game.loop.delta * this.modifiers.chargeSpeed);
		if (this.chargeTimer >= this.superInterval && !this.superCharged) this.addChargedEffect();
		if (this.chargeTimer >= this.chargeInterval && !this.charged) this.addChargedBase();
	}
}

unequiped() {
	this.destroy();
}

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
