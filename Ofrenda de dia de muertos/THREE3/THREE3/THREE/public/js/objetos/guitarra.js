import { RoundedBoxGeometry } from '../js/RoundedBoxGeometry.js';

import * as THREE from 'three';

export default function E10({x,y,z}){

//BASE

var geometry01 = new THREE.BoxGeometry (80,0.5,80);
var material01 = new THREE.MeshLambertMaterial({color:0xff0000, side: THREE.DoubleSide});
var mesh01 = new THREE.Mesh(geometry01,material01);
//scene.add(mesh01);
mesh01.position.set(5,-5,0);

//esfera cuerpo de la guitarra 1
var geometry1A = new THREE.SphereGeometry (2,32,32);
var material1A = new THREE.MeshLambertMaterial({color:0xF4A460, side: THREE.DoubleSide});
var mesh1A = new THREE.Mesh(geometry1A,material1A);
//scene.add(mesh1A);
mesh1A.position.set(1,2,1);
//mesh1A.rotation.set(0,0,0.785);
mesh1A.scale.set(0.3,1,1);

//esfera cuerpo de la guitarra 2
var geometry2A = new THREE.SphereGeometry (2,32,32);
var material2A = new THREE.MeshLambertMaterial({color:0xF4A460, side: THREE.DoubleSide});
var mesh2A = new THREE.Mesh(geometry2A,material2A);
//scene.add(mesh2A);
mesh2A.position.set(1,4,1);
//mesh2A.rotation.set(0,0,0.785);
mesh2A.scale.set(0.3,1,0.75);

//cilindro centro de la guitarra 
var geometry3A = new THREE.CylinderGeometry (2,2,0.6);
var material3A = new THREE.MeshLambertMaterial({color:0x381819, side: THREE.DoubleSide});
var mesh3A = new THREE.Mesh(geometry3A,material3A);
//scene.add(mesh3A);
mesh3A.position.set(1.45,3.5,1);
mesh3A.rotation.set(0,0,1.57);
mesh3A.scale.set(0.5,0.5,0.5);

//cubo redondo el largo de la guitarra 

var geometry4A = new RoundedBoxGeometry(2,9,2,10,0.5);
var material4A = new THREE.MeshLambertMaterial({color:0xA67B5B, side: THREE.DoubleSide});
var mesh4A = new THREE.Mesh(geometry4A,material4A);
//scene.add(mesh4A);
mesh4A.position.set(1,7,1);
//mesh4A.rotation.set(0,0,0.785);
mesh4A.scale.set(0.6,0.6,0.6);

//cubo redondo parte de arriba de la guitarra  

var geometry5A = new RoundedBoxGeometry(2,3,2,10,0.5);
var material5A = new THREE.MeshLambertMaterial({color:0xFF4040, side: THREE.DoubleSide});
var mesh5A = new THREE.Mesh(geometry5A,material5A);
//scene.add(mesh5A);
mesh5A.position.set(1,10,1);
//mesh5A.rotation.set(0,0,0.785);
mesh5A.scale.set(0.6,0.6,0.6);


//cilindro clavijas
var geometry6A = new THREE.CylinderGeometry (0.2, 0.2, 3);
var material6A = new THREE.MeshLambertMaterial({color:0xCCCCCC, side: THREE.DoubleSide});
var mesh6A = new THREE.Mesh(geometry6A,material6A);
//scene.add(mesh6A);
mesh6A.position.set(1,10.6,1);
mesh6A.rotation.set(1.57,0,0);
//mesh6A.scale.set(0.25,0.25,0.25,0.25);

var mesh7A = mesh6A.clone();
//scene.add(mesh7A);
mesh7A.position.set(1,10.1,1);
//mesh7A.rotation.set(0,0,3.3);

var mesh8A = mesh7A.clone();
//scene.add(mesh8A);
mesh8A.position.set(1,9.6,1);
//mesh8A.rotation.set(0,0,3.3);

//cilindro cuerdas
var geometry9A = new THREE.CylinderGeometry (0.04, 0.04, 9.5);
var material9A = new THREE.MeshLambertMaterial({color:0xFFD700, side: THREE.DoubleSide});
var mesh9A = new THREE.Mesh(geometry9A,material9A);
//scene.add(mesh9A);
mesh9A.position.set(1.59,6,1.4);
mesh9A.rotation.set(3.14,0,0);
//mesh9A.scale.set(0.25,0.25,0.25,0.25);

var mesh10A = mesh9A.clone();
//scene.add(mesh10A);
mesh10A.position.set(1.59,6,1.25);
//mesh10A.rotation.set(0,0,3.3);

var mesh11A = mesh10A.clone();
//scene.add(mesh11A);
mesh11A.position.set(1.59,6,1.1);
//mesh11A.rotation.set(0,0,3.3);

var mesh12A = mesh11A.clone();
//scene.add(mesh12A);
mesh12A.position.set(1.59,6,0.96);
//mesh12A.rotation.set(0,0,3.3);

var mesh13A = mesh12A.clone();
//scene.add(mesh13A);
mesh13A.position.set(1.59,6,0.82);
//mesh13A.rotation.set(0,0,3.3);

var mesh14A = mesh13A.clone();
//scene.add(mesh14A);
mesh14A.position.set(1.59,6,0.70);
//mesh14A.rotation.set(0,0,3.3);

//cubo 
var geometry15A = new THREE.BoxGeometry (0.3,0.2,1.7);
var material15A = new THREE.MeshLambertMaterial({color:0xFFFFFF, side: THREE.DoubleSide});
var mesh15A = new THREE.Mesh(geometry15A,material15A);
//scene.add(mesh15A);
mesh15A.position.set(1.5,9.26,1);
//mesh15A.rotation.set(0,0,0.785);
//mesh15A.scale.set(0.25,0.25,0.25,0.25);

var mesh16A = mesh15A.clone();
//scene.add(mesh16A);
mesh16A.position.set(1.5,1.3,1);
//mesh16A.rotation.set(0,0,3.3);

const ESC010=new THREE.Group();
ESC010.add(mesh1A,mesh2A,mesh3A,mesh4A,mesh5A,mesh6A,mesh7A,mesh8A,
    mesh9A,mesh10A,mesh11A,mesh12A,mesh13A,mesh14A,mesh15A,mesh16A);
ESC010.position.set(x,y,z);

return ESC010;

}
