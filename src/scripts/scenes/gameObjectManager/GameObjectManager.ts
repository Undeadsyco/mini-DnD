
// You can write more code here\
export type GameObjectConfig = { x: number, y: number, texture: string, frame?: string | number }
type FindObjectCallback = (effect: any, index: number, obj: any[]) => boolean
// type ManyConfig = { configs: Config[] | undefined, amount: number | undefined }

/* START OF COMPILED CODE */

import { ScriptNode } from "@phaserjs/editor-scripts-base";
/* START-USER-IMPORTS */
import Creature from "../../../gameobjects/creatures/Creature";
import Level from "../../../scenes/Level";
/* END-USER-IMPORTS */

export default class GameObjectManager extends ScriptNode {

	constructor(parent: ScriptNode | Phaser.GameObjects.GameObject | Phaser.Scene) {
		super(parent);

		/* START-USER-CTR-CODE */
		// Write your code here.
		this.initEvents();
		/* END-USER-CTR-CODE */
	}

	public group: Phaser.GameObjects.Group = new Phaser.GameObjects.Group(this.scene, [], { classType: Phaser.Physics.Arcade.Sprite });

	/* START-USER-CODE */

	// Write your code here.

	setMaxSize(size: number) {
		this.group.maxSize = size;
	}

	object?: any;
	protected setObject(object: any) {
		this.object = object;
		this.group.classType = object;
	}

	protected getObject(): typeof this.object {
		let object: typeof this.object = this.group.getFirstDead(false);
		if (!object) {
			object = new this.object(this.scene, 0, 0, "_MISSING");
			this.group.add(object);
		}
		return object;
	}

	public findObject(callback: FindObjectCallback): Phaser.GameObjects.Sprite | undefined {
		return (<Phaser.GameObjects.Sprite[]>this.group.getChildren()).find(callback)
	}

	protected addObject(...args: any[]): Phaser.GameObjects.Sprite[] {
		return []
	}

	protected disableObject(sprite: Phaser.GameObjects.Sprite) {
		this.group.killAndHide(sprite);
	}

	protected removeObject(sprite: Phaser.GameObjects.Sprite) {
		this.group.remove(sprite);
		sprite.destroy(true);
	}

	protected initEvents() {
		this.scene.events.on("add_object", this.addObject, this);
		this.scene.events.on("disable_object", this.disableObject, this);
	}

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
