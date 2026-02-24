class GameScene extends Phaser.Scene{
    constructor(){
        super("scene");
    }

    create(){

        this.matter.world.setBounds(0,0,800,600);

        // ground
        this.matter.add.rectangle(400,580,800,40,{isStatic:true});

        // ===== BODY PARTS =====

        const torso = this.matter.add.rectangle(400,250,40,80,{
            chamfer:5
        });

        const head = this.matter.add.circle(400,180,20);

        const armL = this.matter.add.rectangle(350,250,60,15);
        const armR = this.matter.add.rectangle(450,250,60,15);

        const legL = this.matter.add.rectangle(385,340,20,70);
        const legR = this.matter.add.rectangle(415,340,20,70);

        // ===== JOINTS =====

        // head ↔ torso
        this.matter.add.constraint(head, torso, 40, 0.6);

        // arms
        this.matter.add.constraint(armL, torso, 40, 0.6);
        this.matter.add.constraint(armR, torso, 40, 0.6);

        // legs
        this.matter.add.constraint(legL, torso, 50, 0.7);
        this.matter.add.constraint(legR, torso, 50, 0.7);

        // mouse drag physics
        this.matter.add.mouseSpring({
            stiffness:0.2
        });

        this.add.text(10,10,"Drag body parts!",{
            fontSize:"18px"
        });
    }
}

const config = {
    type: Phaser.AUTO,
    width:800,
    height:600,
    parent:"game",

    physics:{
        default:"matter",
        matter:{
            gravity:{y:1},
            debug:true
        }
    },

    scene:[GameScene]
};

new Phaser.Game(config);