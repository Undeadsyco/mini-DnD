
// You can write more code here
export type EffectConfig = {
	textureKey: string,
	animKey?: string,
	complete?: AnimationCallback,
	update?: AnimationCallback,
	body?: {
		size: { w: number, h: number },
		offset: { x: number, y: number }
	},
	overlap?: Partial<Record<("creatures"), { name: string, callback: (obj1: any, obj2: any) => void }>>
	bringToTop?: boolean;
	sendToBack?: boolean;
};

/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
import Level from "../../scenes/Level";
import Creature from "../creatures/Creature";
import { AnimationCallback } from "../../../types";
/* END-USER-IMPORTS */

export default class Effect extends Phaser.GameObjects.Sprite {

	constructor(scene: Phaser.Scene, x?: number, y?: number, texture?: string, frame?: number | string) {
		super(scene, x ?? 0, y ?? 0, texture || "__DEFAULT", frame);

		/* START-USER-CTR-CODE */
		// Write your code here.
		/* END-USER-CTR-CODE */
	}

	/* START-USER-CODE */

	// Write your code here.

	public parent?: Creature;

	private life = 0;
	private lifespan = 10000;

	init(config: EffectConfig & { parent: Creature }): this {
		const { parent, textureKey, animKey, body, overlap, bringToTop, sendToBack, complete, update } = config;

		this.parent = parent;
		parent.add(this);
		this.setOrigin(0.5, 0.5);

		this
			.setTexture(textureKey)
			.setActive(true)
			.setVisible(true);

		if (animKey) this.play(animKey);
		if (complete) this.once(`animationcomplete-${animKey}`, complete);
		if (update) this.on(`animationupdate`, update);
		if (bringToTop) parent.bringToTop(this);
		if (sendToBack) parent.sendToBack(this);
		if (body) {
			const { size: { w, h }, offset: { x, y } } = body;
			this.scene.physics.add.existing(this);
			(<Phaser.Physics.Arcade.Body>this.body).setSize(w, h).setOffset(x, y);
			(<Phaser.Physics.Arcade.Body>this.body).moves = false;
			(<Phaser.Physics.Arcade.Body>this.body).pushable = false;
		}
		if (overlap) {
			const { creatures } = overlap;
			if (creatures) {
				this.scene.physics.add
					.overlap(this, (<Level>this.scene).getGroups().objects, creatures.callback)
					.setName(creatures.name)
			}
		}

		console.log(this.originX, this.originY);

		return this
	}

	update(...args: any[]): void {
		if (!this.active) {
			if (this.life >= this.lifespan) {
				this.scene.events.emit("remove_effect", this)
			} else this.life += this.scene.game.loop.delta;
		}
	}

	destroy(fromScene?: boolean): void {
		super.destroy(fromScene);
		this.removeAllListeners();
	}

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
