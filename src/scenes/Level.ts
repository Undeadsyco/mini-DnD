
// You can write more code here

/* START OF COMPILED CODE */

import Player from "../gameobjects/creatures/Player";
import GameObjectManager from "../scripts/scenes/gameObjectManager/GameObjectManager";
import ProjectileManager from "../scripts/scenes/projectileManager/ProjectileManager";
import EffectManager from "../scripts/scenes/effectManager/EffectManager";
/* START-USER-IMPORTS */
import Projectile from "../gameobjects/projectiles/Projectile";
import Creature from "../gameobjects/creatures/Creature";
import Zombie from "../gameobjects/creatures/undead/zombie/Zombie";
import { createWorld } from "bitecs";
/* END-USER-IMPORTS */

export default class Level extends Phaser.Scene {

	constructor() {
		super("Level");

		/* START-USER-CTR-CODE */
		// Write your code here.
		/* END-USER-CTR-CODE */
	}

	editorCreate(): void {

		// text
		const text = this.add.text(652, 304, "", {});
		text.setOrigin(0.5, 0.5);
		text.text = "Phaser 3 + Phaser Editor v4\nWebpack + TypeScript";
		text.setStyle({ "align": "center", "fontFamily": "Arial", "fontSize": "3em" });

		// player
		const player = new Player(this, 672, 361);
		this.add.existing(player);

		// gameObjectManager
		const gameObjectManager = new GameObjectManager(this);

		// projectileManager
		const projectileManager = new ProjectileManager(this);

		// effectManager
		const effectManager = new EffectManager(this);

		this.player = player;
		this.gameObjectManager = gameObjectManager;
		this.projectileManager = projectileManager;
		this.effectManager = effectManager;

		this.events.emit("scene-awake");
	}

	private player!: Player;
	private gameObjectManager!: GameObjectManager;
	private projectileManager!: ProjectileManager;
	private effectManager!: EffectManager;

	/* START-USER-CODE */

	// Write your code here

	private world = createWorld({
		components: {
			Texture: { main: [] as String[], shadow: [] as String[] },
		},
	})
	public getWorld() {
		return this.world;
	}

	public settings: any = {};

	findObject(callback: (object: any, index: number, list: any[]) => boolean): Phaser.GameObjects.GameObject | undefined {
		return this.gameObjectManager.findObject(callback)
	}

	getGroups(): Record<("objects" | "projectiles" | "effects"), Phaser.GameObjects.Group> {
		return ({
			objects: this.gameObjectManager.group,
			projectiles: this.projectileManager.group,
			effects: this.effectManager.group,
		})
	}

	private addProjectile(projectile: Projectile) {
		this.add.existing(projectile);
		this.projectileManager.group.add(projectile);
		this.gameObjectManager.group.add(projectile);
	}
	removeProjectile(projectile: Projectile) {
		this.gameObjectManager.group.add(projectile);
		this.projectileManager.group.remove(projectile);
	}

	create() {

		this.editorCreate();

		this.cameras.main.setZoom(this.game.scale.zoom * 2).startFollow(this.player);
		// this.cameras.main.setZoom(this.game.scale.zoom).startFollow(this.player);

		this.events.on("create_projectile", this.addProjectile, this);


		const zombie = new Zombie(this, 725, 362);
		this.add.existing(zombie);
		this.gameObjectManager.group.add(zombie);

		this.physics.add.collider(this.player, this.gameObjectManager.group, (player: any, creature: any) => {
			// player.emit("idle");
			creature.emit("idle");
		});

		this.scene.launch("UI");
	}

	update(time: number, delta: number): void {
		this.player.update();

		this.gameObjectManager.group.getChildren().forEach((obj) => {
			const x1 = this.player.x, y1 = this.player.y, { x: x2, y: y2 } = (obj as Creature)
			if (obj.state === "passive" && Phaser.Math.Distance.Between(x1, x2, y1, y2) > 250) {
				// obj.state = "aggressive";
			}
		});

		if (this.projectileManager.group.getChildren().length > 1) console.log(this.projectileManager.group.getChildren());
	}

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
