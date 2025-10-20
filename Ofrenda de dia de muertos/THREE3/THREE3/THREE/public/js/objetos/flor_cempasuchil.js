import * as THREE from 'three';

export default function E08({x,y,z}){

//BASE

var geometry01 = new THREE.BoxGeometry (80,0.5,80);
var material01 = new THREE.MeshLambertMaterial({color:0xff0000, side: THREE.DoubleSide});
var mesh01 = new THREE.Mesh(geometry01,material01);
//scene.add(mesh01);
mesh01.position.set(5,-5,0);


//esfera centro de la flor 
var geometry1A = new THREE.SphereGeometry (2,16,16);
var texture = new THREE.TextureLoader().load("./assets/flor.png");
var material1A = new THREE.MeshLambertMaterial({map:texture});
var mesh1A = new THREE.Mesh(geometry1A,material1A);
//scene.add(mesh1A);
mesh1A.position.set(0,2,0);
//mesh1A.rotation.set(0,0,0.785);
mesh1A.scale.set(1.1,1.1,1.1);



//esfera petalos
var geometry2A = new THREE.SphereGeometry (2,16,16);
var texture2A = new THREE.TextureLoader().load("./assets/flor.png");
var material2A = new THREE.MeshLambertMaterial({map:texture2A});
var mesh2A = new THREE.Mesh(geometry2A,material2A);
//scene.add(mesh2A);
mesh2A.position.set(-2.5,3,0);
//mesh2A.rotation.set(0,0,0.785);
mesh2A.scale.set(0.4,0.4,0.4);

var mesh3A = mesh2A.clone();
//scene.add(mesh3A);
mesh3A.position.set(-1.4,4.1,0);
mesh3A.rotation.set(0,0,3.3);

var mesh4A = mesh3A.clone();
//scene.add(mesh4A);
mesh4A.position.set(0,4.6,0);
mesh4A.rotation.set(0,0,3.3);

var mesh5A = mesh4A.clone();
//scene.add(mesh5A);
mesh5A.position.set(1.4,4.1,0);
mesh5A.rotation.set(0,0,3.3);

var mesh6A = mesh5A.clone();
//scene.add(mesh6A);
mesh6A.position.set(2.5,3,0);
mesh6A.rotation.set(0,0,3.3);

var mesh7A = mesh6A.clone();
//scene.add(mesh7A);
mesh7A.position.set(2.7,1.5,0);
mesh7A.rotation.set(0,0,3.3);

var mesh8A = mesh7A.clone();
//scene.add(mesh8A);
mesh8A.position.set(2,0.2,0);
mesh8A.rotation.set(0,0,3.3);

var mesh9A = mesh8A.clone();
//scene.add(mesh9A);
mesh9A.position.set(0.7,-0.6,0);
mesh9A.rotation.set(0,0,3.3);

var mesh10A = mesh9A.clone();
//scene.add(mesh10A);
mesh10A.position.set(-0.7,-0.6,0);
mesh10A.rotation.set(0,0,3.3);

var mesh11A = mesh10A.clone();
//scene.add(mesh11A);
mesh11A.position.set(-2,-0.1,0);
mesh11A.rotation.set(0,0,3.3);

var mesh12A = mesh11A.clone();
//scene.add(mesh12A);
mesh12A.position.set(-2.6,1.4,0);
mesh12A.rotation.set(0,0,3.3);


//esfera petalo
var geometry13A = new THREE.SphereGeometry (2,16,16);
var texture3A = new THREE.TextureLoader().load("./assets/flor.png");
var material13A = new THREE.MeshLambertMaterial({map:texture3A});
var mesh13A = new THREE.Mesh(geometry13A,material13A);
//scene.add(mesh13A);
mesh13A.position.set(-2,3.4,-0.7);
mesh13A.rotation.set(0,0,0.5);
mesh13A.scale.set(0.35,0.9,0.40);

var mesh14A = mesh13A.clone();
//scene.add(mesh14A);
mesh14A.position.set(-0.8,4,-0.7);
mesh14A.rotation.set(0,0,3.3);

var mesh15A = mesh14A.clone();
//scene.add(mesh15A);
mesh15A.position.set(0.8,4,-0.7);
mesh15A.rotation.set(0,0,2.8);

var mesh16A = mesh15A.clone();
//scene.add(mesh16A);
mesh16A.position.set(2,3.4,-0.7);
mesh16A.rotation.set(0,0,2.5);

var mesh17A = mesh16A.clone();
//scene.add(mesh17A);
mesh17A.position.set(2.5,2.4,-0.7);
mesh17A.rotation.set(0,0,4.71);

var mesh18A = mesh17A.clone();
//scene.add(mesh18A);
mesh18A.position.set(2.5,0.5,-0.7);
mesh18A.rotation.set(0,0,4.3);

var mesh19A = mesh18A.clone();
//scene.add(mesh19A);
mesh19A.position.set(1.6,-0.3,-0.7);
mesh19A.rotation.set(0,0,3.7);

var mesh20A = mesh19A.clone();
//scene.add(mesh20A);
mesh20A.position.set(0,-0.5,-0.7);
mesh20A.rotation.set(0,0,3.14);

var mesh21A = mesh20A.clone();
//scene.add(mesh21A);
mesh21A.position.set(-1.6,-0.5,-0.7);
mesh21A.rotation.set(0,0,2.4);

var mesh22A = mesh21A.clone();
//scene.add(mesh22A);
mesh22A.position.set(-2.4,0.7,-0.7);
mesh22A.rotation.set(0,0,2);

var mesh23A = mesh22A.clone();
//scene.add(mesh23A);
mesh23A.position.set(-2.4,2,-0.7);
mesh23A.rotation.set(0,0,1.1);

const ESC08=new THREE.Group();
ESC08.add(mesh1A,mesh2A,mesh3A,mesh4A,mesh5A,mesh6A,mesh7A,mesh8A,
    mesh9A,mesh10A,mesh11A,mesh12A,mesh13A,mesh14A,mesh15A,mesh16A,
mesh17A,mesh18A,mesh19A,mesh20A,mesh21A,mesh22A,mesh23A);
ESC08.position.set(x,y,z);

return ESC08;

}
