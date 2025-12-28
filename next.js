console.log("Hello")
const config = {
    width : 599,
    height : 280,
    // backgroundColor: 'gold',
    type : Phaser.AUTO,
    physics: {
        default : 'arcade',
        arcade : {
            gravity:{y: 0}
        }
    },
    scene : {
        preload: preload,
        create : create,
        update : update,
    }
}

var game = new Phaser.Game(config)
let cristiano
let cursors
function preload(){
    this.load.image('cristiano','cristiano.png')
}
function create(){
    cristiano = this.physics.add.image(50,150, 'cristiano')
    // this.tage.backgroundColor = "#3366cc";
    cristiano.body.collideWorldBounds = true
    cursors = this.input.keyboard.createCursorKeys();
    console.log(cursors)
}
function update(){
    cristiano.setVelocityX(0)
    cristiano.setVelocityY(0)
    if(cursors.up.isDown){
        console.log("Touche appuyer !!")
        cristiano.setVelocity(0, -150)
    }
    if(cursors.left.isDown){
        console.log("Touche appuyer !!")
        cristiano.setVelocity(-150,0)
    }    
    if(cursors.right.isDown){
        console.log("Touche appuyer !!")
        cristiano.setVelocity(150,0)
    }
    if(cursors.down.isDown){
        console.log("Touche appuyer !!")
        cristiano.setVelocity(0,150)
    }
}