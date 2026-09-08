
// You can write more code here
type FindEffectCallback = (effect: Phaser.GameObjects.Sprite, index: number, obj: Phaser.GameObjects.Sprite[]) => boolean

/* START OF COMPILED CODE */

import GameObjectManager from "../gameObjectManager/GameObjectManager";
import { ScriptNode } from "@phaserjs/editor-scripts-base";
/* START-USER-IMPORTS */
import Effect, { EffectConfig } from "../../../gameobjects/effects/Effect";
import Creature from "../../../gameobjects/creatures/Creature";
import Level from "../../../scenes/Level";
/* END-USER-IMPORTS */

export default class EffectManager extends GameObjectManager {

	constructor(parent: ScriptNode | Phaser.GameObjects.GameObject | Phaser.Scene) {
		super(parent);

		/* START-USER-CTR-CODE */
		// Write your code here.

		this.setObject(Effect);
		this.group = new Phaser.GameObjects.Group(this.scene, [], { classType: Effect, });

		/* END-USER-CTR-CODE */
	}

	/* START-USER-CODE */

	// Write your code here.

	override findObject(callback: FindEffectCallback): Phaser.GameObjects.Sprite | undefined {
		return super.findObject(callback);
	}

	override addObject(configs: EffectConfig[], parent: Creature): Phaser.GameObjects.Sprite[] {
		return configs.map(config => {
			const effect = this.getObject().init({ ...config, parent });
			(<Level>this.scene).getGroups().objects.add(effect);
			return effect;
		})
	}

	protected disableObject(effect: Effect) {
		this.group.killAndHide(effect);
		effect.parent?.remove(effect);
		effect.parent = undefined;
		if (effect.body) {
			this.scene.physics.world.disable(effect);
			this.scene.physics.world.colliders.getActive().find(i => (
				i.object1 === effect || i.object2 === effect
			))?.destroy();
		}
	}

	protected override removeObject(effect: Phaser.GameObjects.Sprite): void {
		this.group.remove(effect, true);
		(<Level>this.scene).getGroups().objects.remove(effect);
		effect.destroy();
	}

	protected override initEvents(): void {
		this.scene.events.on("add_effects", this.addObject, this);
		this.scene.events.on("remove_effect", this.removeObject, this);
		this.scene.events.on("disable_effect", this.disableObject, this);
	}

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
