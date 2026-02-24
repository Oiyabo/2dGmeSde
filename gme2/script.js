const {
 Engine,
 Render,
 Runner,
 Bodies,
 Composite,
 Constraint,
 Mouse,
 MouseConstraint
} = Matter;

const engine = Engine.create();
const world = engine.world;

const canvas = document.getElementById("world");

const render = Render.create({
 canvas,
 engine,
 options:{
  width: window.innerWidth,
  height: window.innerHeight,
  wireframes:false,
  background:"#111"
 }
});

Render.run(render);
Runner.run(Runner.create(), engine);

//====================
// GROUND
//====================
const ground = Bodies.rectangle(
 window.innerWidth/2,
 window.innerHeight-40,
 window.innerWidth,
 80,
 {isStatic:true}
);

//====================
// BODY PARTS
//====================

// head
const head = Bodies.circle(400,150,18);

// torso
const torso = Bodies.rectangle(400,230,30,90);

// upper arms
const upperArmL = Bodies.rectangle(350,220,60,12);
const upperArmR = Bodies.rectangle(450,220,60,12);

// lower arms
const lowerArmL = Bodies.rectangle(320,220,60,10);
const lowerArmR = Bodies.rectangle(480,220,60,10);

// upper legs
const upperLegL = Bodies.rectangle(385,310,14,70);
const upperLegR = Bodies.rectangle(415,310,14,70);

// lower legs
const lowerLegL = Bodies.rectangle(385,370,12,70);
const lowerLegR = Bodies.rectangle(415,370,12,70);

//====================
// JOINTS
//====================

// neck
const neck = Constraint.create({
 bodyA: head,
 pointA:{x:0,y:18},
 bodyB: torso,
 pointB:{x:0,y:-45},
 stiffness:0.9
});

// shoulders
const shoulderL = Constraint.create({
 bodyA: torso,
 pointA:{x:-15,y:-30},
 bodyB: upperArmL,
 pointB:{x:30,y:0},
 stiffness:0.8
});

const shoulderR = Constraint.create({
 bodyA: torso,
 pointA:{x:15,y:-30},
 bodyB: upperArmR,
 pointB:{x:-30,y:0},
 stiffness:0.8
});

// elbows
const elbowL = Constraint.create({
 bodyA: upperArmL,
 pointA:{x:-30,y:0},
 bodyB: lowerArmL,
 pointB:{x:30,y:0},
 stiffness:0.8
});

const elbowR = Constraint.create({
 bodyA: upperArmR,
 pointA:{x:30,y:0},
 bodyB: lowerArmR,
 pointB:{x:-30,y:0},
 stiffness:0.8
});

// hips
const hipL = Constraint.create({
 bodyA: torso,
 pointA:{x:-8,y:45},
 bodyB: upperLegL,
 pointB:{x:0,y:-35},
 stiffness:0.9
});

const hipR = Constraint.create({
 bodyA: torso,
 pointA:{x:8,y:45},
 bodyB: upperLegR,
 pointB:{x:0,y:-35},
 stiffness:0.9
});

// knees
const kneeL = Constraint.create({
 bodyA: upperLegL,
 pointA:{x:0,y:35},
 bodyB: lowerLegL,
 pointB:{x:0,y:-35},
 stiffness:0.9
});

const kneeR = Constraint.create({
 bodyA: upperLegR,
 pointA:{x:0,y:35},
 bodyB: lowerLegR,
 pointB:{x:0,y:-35},
 stiffness:0.9
});

Composite.add(world,[
 ground,
 head,
 torso,
 upperArmL, upperArmR,
 lowerArmL, lowerArmR,
 upperLegL, upperLegR,
 lowerLegL, lowerLegR,
 neck,
 shoulderL, shoulderR,
 elbowL, elbowR,
 hipL, hipR,
 kneeL, kneeR
]);

//====================
// MOUSE DRAG EDITOR
//====================

const mouse = Mouse.create(render.canvas);

const mouseConstraint = MouseConstraint.create(engine,{
 mouse:mouse,
 constraint:{
  stiffness:0.2,
  render:{visible:false}
 }
});

Composite.add(world, mouseConstraint);

//====================
// RESIZE
//====================
window.addEventListener("resize",()=>{
 render.canvas.width = window.innerWidth;
 render.canvas.height = window.innerHeight;
});