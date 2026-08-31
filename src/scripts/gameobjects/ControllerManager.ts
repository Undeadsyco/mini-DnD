
// You can write more code here

/* START OF COMPILED CODE */

import { ScriptNode } from "@phaserjs/editor-scripts-base";
/* START-USER-IMPORTS */
import Player from "../../gameobjects/creatures/Player";
import Level from "../../scenes/Level";
/* END-USER-IMPORTS */

export default class ControllerManager extends ScriptNode {

	constructor(parent: ScriptNode | Phaser.GameObjects.GameObject | Phaser.Scene) {
		super(parent);

		/* START-USER-CTR-CODE */
		// Write your code here.

		this.keys = {
			"jump": { key: this.addKey(this.space), disabled: false },
			"crawl": { key: this.addKey(this.shift) },
			"equip": { key: this.addKey(this.q), disabled: false },
			"attack": { key: this.addKey(this.z), disabled: false },
			"movement": {
				"up": { key: this.addKey(this.scene.settings?.movementType === "wasd" ? this.w : this.up), disabled: false },
				"left": { key: this.addKey(this.scene.settings?.movementType === "wasd" ? this.a : this.left), disabled: false },
				"down": { key: this.addKey(this.scene.settings?.movementType === "wasd" ? this.s : this.down), disabled: false },
				"right": { key: this.addKey(this.scene.settings?.movementType === "wasd" ? this.d : this.right), disabled: false },
			},
			"number": {
				one: { key: this.addKey(this.one), disabled: false },
				two: { key: this.addKey(this.two), disabled: false },
				three: { key: this.addKey(this.three), disabled: false },
				four: { key: this.addKey(this.four), disabled: false },
				five: { key: this.addKey(this.five), disabled: false },
			}
		}

		this.initEvents();

		/* END-USER-CTR-CODE */
	}

	public w: number = Phaser.Input.Keyboard.KeyCodes.W;
	public a: number = Phaser.Input.Keyboard.KeyCodes.A;
	public s: number = Phaser.Input.Keyboard.KeyCodes.S;
	public d: number = Phaser.Input.Keyboard.KeyCodes.D;
	public up: number = Phaser.Input.Keyboard.KeyCodes.UP;
	public left: number = Phaser.Input.Keyboard.KeyCodes.LEFT;
	public down: number = Phaser.Input.Keyboard.KeyCodes.DOWN;
	public right: number = Phaser.Input.Keyboard.KeyCodes.RIGHT;
	public space: number = Phaser.Input.Keyboard.KeyCodes.SPACE;
	public z: number = Phaser.Input.Keyboard.KeyCodes.Z;
	public x: number = Phaser.Input.Keyboard.KeyCodes.X;
	public shift: number = Phaser.Input.Keyboard.KeyCodes.SHIFT;
	public one: number = Phaser.Input.Keyboard.KeyCodes.ONE;
	public two: number = Phaser.Input.Keyboard.KeyCodes.TWO;
	public three: number = Phaser.Input.Keyboard.KeyCodes.THREE;
	public four: number = Phaser.Input.Keyboard.KeyCodes.FOUR;
	public five: number = Phaser.Input.Keyboard.KeyCodes.FIVE;
	public six: number = Phaser.Input.Keyboard.KeyCodes.SIX;
	public seven: number = Phaser.Input.Keyboard.KeyCodes.SEVEN;
	public eight: number = Phaser.Input.Keyboard.KeyCodes.EIGHT;
	public nine: number = Phaser.Input.Keyboard.KeyCodes.NINE;
	public q: number = Phaser.Input.Keyboard.KeyCodes.Q;

	/* START-USER-CODE */

	// Write your code here.

	override get scene(): Level {
		return super.scene as Level;
	}

	override get gameObject(): Player {
		return super.gameObject as Player;
	}

	public isMovementKeyDown(): boolean {
		return (
			this.keys.movement.up.key.isDown ||
			this.keys.movement.left.key.isDown ||
			this.keys.movement.down.key.isDown ||
			this.keys.movement.right.key.isDown
		)
	}

	public isShiftKeyDown(): boolean {
		return this.keys.crawl.key.isDown;
	}

	public setDirection() {
		if (this.gameObject.main.anims.isPlaying && this.gameObject.main.anims.currentAnim?.key.includes("jump")) return;
		if (this.gameObject.main.anims.isPlaying && this.gameObject.main.anims.currentAnim?.key.includes("attack")) return;
		if (this.gameObject.main.anims.isPlaying && this.gameObject.main.anims.currentAnim?.key.includes("charge")) return;
		if (this.gameObject.main.anims.isPlaying && this.gameObject.main.anims.currentAnim?.key.includes("super")) return;
		const { up, down, left, right } = this.keys.movement;
		let x = 0, y = 0;

		if (up.key.isDown && down.key.isDown) y = 0;
		else if (up.key.isDown) y = -1;
		else if (down.key.isDown) y = 1;

		if (left.key.isDown && right.key.isDown) x = 0;
		else if (left.key.isDown) x = -1;
		else if (right.key.isDown) x = 1;

		if (x !== 0 || y !== 0)
			this.gameObject.handleWalk(Phaser.Math.Angle.Between(0, 0, x, y));
		else this.gameObject.handleIdle();
	}

	public keys;

	private addKey(keyCode: number) {
		return this.scene.input.keyboard!.addKey(keyCode);
	}

	private initEvents() {
		Object.values(this.keys.movement).forEach((value) => {
			value.key.on("down", this.setDirection, this);
			value.key.on("up", this.setDirection, this);
		})

		this.keys.crawl.key.on("down", () => {
			this.gameObject.speed = 15;
			if (this.isMovementKeyDown()) this.gameObject.setState("crawl");
		});
		this.keys.crawl.key.on("up", () => {
			this.gameObject.speed = 20;
			if (this.isMovementKeyDown()) this.setDirection();
			else this.gameObject.setState("idle");
		});

		this.keys.jump.key.on("down", () => {
			if (this.keys.jump.disabled) return;
			this.keys.jump.disabled = true;
			this.gameObject.handleJump();
		});

		this.keys.attack.key.on("down", (key: Phaser.Input.Keyboard.Key) => {
			const interval = setTimeout(() => {
				if (!this.keys.attack.disabled && key.isDown && key.getDuration() >= 200) {
					this.gameObject.handleIdle();
					this.gameObject.weapon?.startCharging();
					clearTimeout(interval);
				}
			}, 200);
		});
		this.keys.attack.key.on("up", (key: Phaser.Input.Keyboard.Key) => {
			if (this.keys.attack.disabled) return;

			this.gameObject.handleIdle();
			if (!this.gameObject.weapon) {
				this.gameObject.handleAttack();
				this.keys.attack.disabled = true;
			} else if (key.duration < 200) {
				this.gameObject.weapon.handleAttack();
				this.keys.attack.disabled = true;
			} else if (this.gameObject.weapon.superCharged) {
				this.gameObject.weapon.stopCharging();
				this.gameObject.weapon.handleSuperAttack();
				this.keys.attack.disabled = true;
			} else if (this.gameObject.weapon.charged) {
				this.gameObject.weapon.stopCharging();
				this.gameObject.weapon.handleChargedAttack();
				this.keys.attack.disabled = true;
			} else {
				this.gameObject.weapon.stopCharging();
				this.gameObject.weapon.resetCharge();
			}
		});

		this.keys.number.one.key.on("down", () => { this.gameObject.equipWeapon("sword"); });
		this.keys.number.two.key.on("down", () => { this.gameObject.equipWeapon("bow"); });
		this.keys.number.three.key.on("down", () => { this.gameObject.equipWeapon("longsword"); });
		// this.keys.number.four.key.on("down", () => { this.gameObject.equipWeapon("spear"); });
		// this.keys.number.five.key.on("down", () => { this.gameObject.equipWeapon("waraxe"); });

		this.gameObject.on("enable_btn", ({ btn }: { btn: string }) => {
			switch (btn) {
				case "jump":
					this.keys.jump.disabled = false;
					break;
				case "attack":
					this.keys.attack.disabled = false;
					break;
			}
			this.setDirection();
		});
		this.gameObject.on("disable_btn", ({ btn }: { btn: string }) => {
			switch (btn) {
				case "jump":
					this.keys.jump.disabled = true;
					break;
				case "attack":
					this.keys.attack.disabled = true;
					break;
			}
		});
	}

	protected destroy(): void {
		Object.values(this.keys.movement).forEach((value) => {
			value.key.off("down");
			value.key.off("up");
		});

		this.keys.crawl.key.off("down");
		this.keys.crawl.key.off("up");

		this.keys.jump.key.off("down");

		this.keys.attack.key.off("down");
		this.keys.attack.key.off("up");

		this.keys.equip.key.off("down");

		this.keys.number.one.key.off("down");
		this.keys.number.two.key.off("down");
		this.keys.number.three.key.off("down");
		this.keys.number.four.key.off("down");
	}

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
