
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
import Level from "~/src/scenes/Level";
import Player from "~/src/gameobjects/creatures/Player";
import Creature from "~/src/gameobjects/creatures/Creature";
import Effect, { EffectConfig } from "~/src/gameobjects/effects/Effect";
import { SlashWeapons } from "./Slash";
import { ShotWeapons } from "./Shot";
import { SwingWeapons } from "./Swing";
import { ThrustWeapons } from "./Thrust";
import { TwohandedWeapons } from "./Twohanded";
import { AnimationCallback, directions, MovementTypes } from "~/types";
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
	protected range = 0;

	protected foregroundConfig: EffectConfig & { complete: AnimationCallback } = {
		textureKey: "weapon_anim_textures",
		complete: (anim, frame, sprite) => {
			if (this.charged || this.superCharged) this.endChargeEffect();
			this.gameObject.resetTimescale();
			this.scene.events.emit("disable_effect", sprite);
			this.gameObject.emit("enable_btn", { btn: "attack" });
		}
	}
	protected backgroundConfig: EffectConfig = {
		textureKey: "weapon_anim_textures",
		complete: (anim, frame, sprite) => this.scene.events.emit("disable_effect", sprite),
		sendToBack: true,
	}

	private textureKey = "weapon_anim_textures"
	protected animKeys: String[] = [];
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
		this.gameObject.getAll().forEach(effect => effect instanceof Phaser.GameObjects.Sprite ? effect.anims.timeScale *= this.modifiers.proficiency : null);
	}

	init({ weapon, proficiency, chargeSpeed, chargeInterval, superInterval }: WeaponConfig): this {
		this.weapon = weapon;
		// if (proficiency) this.setModifier("proficiency", proficiency);
		// if (chargeSpeed) this.chargeSpeed = chargeSpeed;
		// if (chargeInterval) this.chargeInterval = chargeInterval;
		// this.superInterval = superInterval ?? this.chargeInterval * 2.5;

		return this;
	}

	private createAttackEffectConfig(animKey: string): EffectConfig {
		return ({
			textureKey: this.textureKey,
			animKey: animKey,

		})
	}

	public handleAttack(): void {
		this.adjustTimescale();
		const direction: directions = getDirections[this.attackDirections](this.gameObject.radians);
		let size = { w: 0, h: 0 };
		let offset = { x: 13, y: 14 }
		switch (direction) {
			case "up":
				offset = { x: 13, y: 14 - this.range }
				size = { w: this.gameObject.body.width, h: this.gameObject.body.height + this.range };
				break;
			case "down":
				offset = { x: 13, y: 14 }
				size = { w: this.gameObject.body.width, h: this.gameObject.body.height + this.range };
				break;
			case "right":
				size = { w: this.gameObject.body.width + this.range, h: this.gameObject.body.height };
				break;
			case "left":
				offset = { x: 13 - this.range, y: 14 }
				size = { w: this.gameObject.body.width + this.range, h: this.gameObject.body.height };
				break;
			case "up_right":
				offset = { x: 13, y: 14 - this.range }
				size = { w: this.gameObject.body.width + this.range, h: this.gameObject.body.height + this.range }
				break;
			case "down_right":
				size = { w: this.gameObject.body.width + this.range, h: this.gameObject.body.height + this.range }
				break;
			case "down_left":
				offset = { x: 13 - this.range, y: 14 }
				size = { w: this.gameObject.body.width + this.range, h: this.gameObject.body.height + this.range }
				break;
			case "up_left":
				offset = { x: 13 - this.range, y: 14 - this.range }
				size = { w: this.gameObject.body.width + this.range, h: this.gameObject.body.height + this.range }
				break;
		}

		this.gameObject.main.play(`${this.creatureKey}_${direction}`);
		this.gameObject.shadow.play(`${this.creatureKey}_${direction}_shadow`);
		const configs: EffectConfig[] = this.animKeys.map((key, i) => ({
			textureKey: this.textureKey,
			animKey: `${key}_${direction}`,
			complete: i === 0 ? (
				(anim: Phaser.Animations.Animation, frame: Phaser.Animations.AnimationFrame, sprite: Phaser.GameObjects.Sprite) => {
					if (this.charged || this.superCharged) this.endChargeEffect();
					this.gameObject.resetTimescale();
					this.scene.events.emit("disable_effect", sprite)
					this.gameObject.emit("enable_btn", { btn: "attack" });
				}
			) : (
				(anim: Phaser.Animations.Animation, frame: Phaser.Animations.AnimationFrame, sprite: Phaser.GameObjects.Sprite) => (
					this.scene.events.emit("disable_effect", sprite)
				)
			),
			body: i === 0 ? { size, offset } : undefined,
			overlap: i !== 0 ? undefined : {
				creatures: {
					name: "player_attack_overlap",
					callback: (attack: any, creature: any) => {
						if ((<Creature>creature).state !== "damaged") creature.emit("damage");
						attack.once(`animationcomplete-${attack.anims.currentAnim?.key}`, () => (<Creature>creature).state = "aggressive")
					}
				}
			},
			sendToBack: i === 0 ? false : true,

		}));
		// const configs = this.backgroundConfig.textureKey ? [this.foregroundConfig, this.backgroundConfig] : [this.foregroundConfig]
		this.scene.events.emit("add_effects", configs, this.gameObject);
	}

	public handleChargedAttack() {
		this.adjustTimescale();
		const effect = this.scene.findObject(effect => effect.anims.currentAnim?.key === `${this.weapon}_charge_hold`);
		if (effect) this.scene.events.emit("disable_effect", effect);

		this.gameObject.main.play(this.creatureKey);
		this.gameObject.shadow.play(`${this.creatureKey}_shadow`);
		this.scene.events.emit("add_effects", [this.foregroundConfig, this.backgroundConfig], this.gameObject);
	}

	public handleSuperAttack() {
		this.adjustTimescale();
		const effect = this.scene.findObject(effect => effect.anims.currentAnim?.key === `${this.weapon}_charge_hold`);
		if (effect) this.scene.events.emit("disable_effect", effect);

		this.gameObject.main.play(this.creatureKey);
		this.gameObject.shadow.play(`${this.creatureKey}_shadow`);
		this.scene.events.emit("add_effects", [this.foregroundConfig, this.backgroundConfig], this.gameObject);
	}

	public startCharging() {
		if (this.chargeable) {
			this.charging = true;
			this.gameObject.main.play(`base_${this.gameObject.species}_charge_start`);
			this.gameObject.shadow.play(`base_${this.gameObject.species}_charge_start_shadow`);
			this.scene.events.emit("add_effects", [{
				textureKey: this.foregroundConfig.textureKey,
				animKey: `${this.weapon}_charge_start`,
				complete: (_: Phaser.Animations.Animation, __: Phaser.Animations.AnimationFrame, sprite: Phaser.GameObjects.Sprite) => {
					this.gameObject.main.play(`base_${this.gameObject.species}_charge_hold`);
					this.gameObject.shadow.play(`base_${this.gameObject.species}_charge_hold_shadow`);
					sprite.play(`${this.weapon}_charge_hold`);
					// sprite.on("animationupdate", () => {
					// 	if (this.chargeTimer >= 3000) this.handleSuperAttack();
					// });
				}
			}]);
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
		const effect = this.scene.findObject(effect => effect.anims.currentAnim?.key === `${this.weapon}_charge_hold`)
		if (effect) this.scene.events.emit("disable_effect", effect);
	}

	private addChargeEffect({ base, aura }: { base?: boolean, aura?: boolean }) {
		this.charged = true;
		const configs: any[] = [];
		if (base) {
			this.charged = true;
			configs.push({
				textureKey: "buff_anim_textures",
				animKey: "buff_base_hold_red",
				sendToBack: true,
			});
		}
		if (aura) {
			this.superCharged = true
			configs.push({
				textureKey: "buff_anim_textures",
				animKey: "buff_effect_hold_red",
			});
		}
		this.scene.events.emit("add_effects", configs);
	}

	public endChargeEffect() {
		const base = this.scene.findObject(effect => effect.anims.currentAnim?.key === "buff_base_hold_red"),
			effect = this.scene.findObject(effect => effect.anims.currentAnim?.key === "buff_effect_hold_red");

		if (base) (<Effect>base).play("buff_base_end_blinking_red")
			.once("animationcomplete-buff_base_end_blinking_red", (_: any, __: any, sprite: Phaser.GameObjects.Sprite) => {
				this.scene.events.emit("disable_effect", sprite);
			});

		if (effect) (<Effect>effect).play("buff_effect_end_blinking_red")
			.once("animationcomplete-buff_effect_end_blinking_red", (_: any, __: any, sprite: Phaser.GameObjects.Sprite) => {
				this.scene.events.emit("disable_effect", sprite);
			});

		this.resetCharge();
	}

	update() {
		if (this.charging) {
			this.chargeTimer += (this.scene.game.loop.delta * this.modifiers.chargeSpeed);
			if (this.chargeTimer >= this.superInterval && !this.superCharged) this.addChargeEffect({ aura: true });
			if (this.chargeTimer >= this.chargeInterval && !this.charged) this.addChargeEffect({ base: true });
		}
	}

	unequiped() {
		this.destroy();
	}

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
