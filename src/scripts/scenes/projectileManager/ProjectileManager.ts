
// You can write more code here

/* START OF COMPILED CODE */

import GameObjectManager from "../gameObjectManager/GameObjectManager";
import { ScriptNode } from "@phaserjs/editor-scripts-base";
/* START-USER-IMPORTS */
import Projectile from "../../../gameobjects/projectiles/Projectile";
import Creature from "../../../gameobjects/creatures/Creature";
import Level from "../../../scenes/Level";
/* END-USER-IMPORTS */

export default class ProjectileManager extends GameObjectManager {

	constructor(parent: ScriptNode | Phaser.GameObjects.GameObject | Phaser.Scene) {
		super(parent);

		// this (prefab fields)
		this.group = new Phaser.GameObjects.Group(this.scene, [], { classType: Projectile, });

		/* START-USER-CTR-CODE */
		// Write your code here.
		if (this.gameObject) {
			this.gameObject.on("remove_projectile", () => {
				
			})
		}
		/* END-USER-CTR-CODE */
	}

	/* START-USER-CODE */

	// Write your code here.

	override get scene(): Level {
		return super.scene as Level;
	}

	override get gameObject(): Creature | undefined {
		return super.gameObject as Creature | undefined;
	}

	override group: Phaser.GameObjects.Group = new Phaser.GameObjects.Group(this.scene, [], { classType: Projectile, });

	protected override setObject(projectile: typeof Projectile) {
		super.setObject(projectile);
	}

	protected override addObject(configs: { parent: Creature }[]): Phaser.GameObjects.Sprite[] {
		return configs.map(config => this.getObject().init(config))
	}

	createOne() {
		const projectile: Projectile = this.group.create().init(this.gameObject)
		this.scene.events.emit("create_projectile", projectile);
	}

	getOne() {
		const projectile = this.group.get();
	}

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
