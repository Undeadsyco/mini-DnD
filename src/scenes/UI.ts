
// You can write more code here

/* START OF COMPILED CODE */

/* START-USER-IMPORTS */
/* END-USER-IMPORTS */

export default class UI extends Phaser.Scene {

	constructor() {
		super("UI");

		/* START-USER-CTR-CODE */
		// Write your code here.
		console.log("UI")
		/* END-USER-CTR-CODE */
	}

	editorCreate(): void {

		// selection
		const selection = this.add.container(112, 640);

		// magica
		const magica = this.add.container(0, 0);
		selection.add(magica);

		// ellipse_1
		const ellipse_1 = this.add.ellipse(0, 0, 128, 128);
		ellipse_1.isFilled = true;
		ellipse_1.fillColor = 0;
		magica.add(ellipse_1);

		// ellipse
		const ellipse = this.add.ellipse(0, 0, 120, 120);
		ellipse.isStroked = true;
		ellipse.strokeColor = 15448324;
		ellipse.lineWidth = 4;
		magica.add(ellipse);

		// item1
		const item1 = this.add.container(-61, -75);
		selection.add(item1);

		// ellipse_3
		const ellipse_3 = this.add.ellipse(0, 0, 64, 64);
		ellipse_3.isFilled = true;
		ellipse_3.fillColor = 0;
		item1.add(ellipse_3);

		// ellipse_6
		const ellipse_6 = this.add.ellipse(0, 0, 56, 56);
		ellipse_6.isFilled = true;
		ellipse_6.isStroked = true;
		ellipse_6.strokeColor = 15448324;
		ellipse_6.lineWidth = 4;
		item1.add(ellipse_6);

		// image_1
		const image_1 = this.add.image(-2, 0, "Minifantasy_CraftingAndProfessionsWeaponIcons", 323);
		image_1.scaleX = 4;
		image_1.scaleY = 4;
		item1.add(image_1);

		// text_1
		const text_1 = this.add.text(0, 29, "", {});
		text_1.setOrigin(0.5, 1);
		text_1.text = "1";
		text_1.setStyle({ "color": "#000000ff", "fontSize": "18px" });
		item1.add(text_1);

		// item2
		const item2 = this.add.container(0, -96);
		selection.add(item2);

		// ellipse_2
		const ellipse_2 = this.add.ellipse(0, 0, 64, 64);
		ellipse_2.isFilled = true;
		ellipse_2.fillColor = 0;
		item2.add(ellipse_2);

		// ellipse_5
		const ellipse_5 = this.add.ellipse(0, 0, 56, 56);
		ellipse_5.isFilled = true;
		ellipse_5.isStroked = true;
		ellipse_5.strokeColor = 15448324;
		ellipse_5.lineWidth = 4;
		item2.add(ellipse_5);

		// image_3
		const image_3 = this.add.image(0, 0, "Minifantasy_CraftingAndProfessionsWeaponIcons", 400);
		image_3.scaleX = 4;
		image_3.scaleY = 4;
		item2.add(image_3);

		// text_2
		const text_2 = this.add.text(0, 29, "", {});
		text_2.setOrigin(0.5, 1);
		text_2.text = "2";
		text_2.setStyle({ "color": "#000000ff", "fontSize": "18px" });
		item2.add(text_2);

		// tiem3
		const tiem3 = this.add.container(61, -75);
		selection.add(tiem3);

		// ellipse_4
		const ellipse_4 = this.add.ellipse(0, 0, 64, 64);
		ellipse_4.isFilled = true;
		ellipse_4.fillColor = 0;
		tiem3.add(ellipse_4);

		// ellipse_7
		const ellipse_7 = this.add.ellipse(0, 0, 56, 56);
		ellipse_7.isFilled = true;
		ellipse_7.isStroked = true;
		ellipse_7.strokeColor = 15448324;
		ellipse_7.lineWidth = 4;
		tiem3.add(ellipse_7);

		// image_2
		const image_2 = this.add.image(0, 0, "Minifantasy_CraftingAndProfessionsWeaponIcons", 378);
		image_2.scaleX = 4;
		image_2.scaleY = 4;
		tiem3.add(image_2);

		// text_3
		const text_3 = this.add.text(0, 29, "", {});
		text_3.setOrigin(0.5, 1);
		text_3.text = "3";
		text_3.setStyle({ "color": "#000000ff", "fontSize": "18px" });
		tiem3.add(text_3);

		this.events.emit("scene-awake");
	}

	/* START-USER-CODE */

	// Write your code here

	create() {

		this.editorCreate();
	}

	/* END-USER-CODE */
}

/* END OF COMPILED CODE */

// You can write more code here
