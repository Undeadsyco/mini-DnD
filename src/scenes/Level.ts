
// You can write more code here

/* START OF COMPILED CODE */

import Player from "../gameobjects/creatures/Player";
import EffectManager from "../scripts/scenes/effectManager/EffectManager";
import GameObjectManager from "../scripts/scenes/gameObjectManager/GameObjectManager";
import ProjectileManager from "../scripts/scenes/projectileManager/ProjectileManager";      
/* START-USER-IMPORTS */
import Projectile from "../gameobjects/projectiles/Projectile"; 
import Creature from "../gameobjects/creatures/Creature";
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

		// effectManager
		const effectManager = new EffectManager(this);

		// gameObjectManager
		const gameObjectManager = new GameObjectManager(this);

		// projectileManager
		const projectileManager = new ProjectileManager(this);

		this.player = player;
		this.effectManager = effectManager;
		this.gameObjectManager = gameObjectManager;
		this.projectileManager = projectileManager;

		this.events.emit("scene-awake");
	}

	private player!: Player;
	private effectManager!: EffectManager;
	private gameObjectManager!: GameObjectManager;
	private projectileManager!: ProjectileManager;

	/* START-USER-CODE */

	// Write your code here

	public settings: any = {};

	getGroups(): Record<("projectiles"), Phaser.GameObjects.Group> {
		return ({
			projectiles: this.projectileManager.group,
			// effects: this.effectManager.group,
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

		// this.cameras.main.setZoom(this.game.scale.zoom*2).startFollow(this.player);
		this.cameras.main.setZoom(this.game.scale.zoom).startFollow(this.player);

		this.events.on("create_projectile", this.addProjectile, this);

		this.scene.launch("UI");
	}

	update(time: number, delta: number): void {

	}

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
