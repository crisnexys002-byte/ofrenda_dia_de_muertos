import { RoundedBoxGeometry } from '../js/RoundedBoxGeometry.js';
import * as THREE from 'three';

export default function E04({x,y,z}){
//BASE

var geometry01 = new THREE.BoxGeometry (80,0.5,80);
var material01 = new THREE.MeshLambertMaterial({color:0xff0000, side: THREE.DoubleSide});
var mesh01 = new THREE.Mesh(geometry01,material01);
//scene.add(mesh01);
mesh01.position.set(5,-5,0);


//esfera la cabeza
var geometry1A = new THREE.SphereGeometry (2,16,16);
var texture = new THREE.TextureLoader().load("./assets/adorno.jpg");
var material1A = new THREE.MeshLambertMaterial({map:texture});
var mesh1A = new THREE.Mesh(geometry1A,material1A);
//scene.add(mesh1A);
mesh1A.position.set(0,2,0);
//mesh1A.rotation.set(0,0,0.785);
mesh1A.scale.set(1.1,1.1,1.1);

//esfera la cabeza la parte de abajo
var geometry2A = new THREE.SphereGeometry (2,16,16);
var material2A = new THREE.MeshLambertMaterial({color:0xFFFFFF, side: THREE.DoubleSide});
var mesh2A = new THREE.Mesh(geometry2A,material2A);
//scene.add(mesh2A);
mesh2A.position.set(0,1.5,1.1);
//mesh2A.rotation.set(0,0,0.785);
mesh2A.scale.set(0.7,0.7,0.7);



//esfera nariz forma 1 
var geometry3A = new THREE.SphereGeometry (2,16,16);
var material3A = new THREE.MeshLambertMaterial({color:0x000000, side: THREE.DoubleSide});
var mesh3A = new THREE.Mesh(geometry3A,material3A);
//scene.add(mesh3A);
mesh3A.position.set(0.2,2.1,2.3);
mesh3A.rotation.set(0,0,0.5);
mesh3A.scale.set(0.1,0.2,0.1);


//esfera nariz forma 2
var geometry4A = new THREE.SphereGeometry (2,16,16);
var material4A = new THREE.MeshLambertMaterial({color:0x000000, side: THREE.DoubleSide});
var mesh4A = new THREE.Mesh(geometry4A,material4A);
//scene.add(mesh4A);
mesh4A.position.set(-0.2,2.1,2.3);
mesh4A.rotation.set(0,0,-0.5);
mesh4A.scale.set(0.1,0.2,0.1);

//esfera ojo 1
var geometry5A = new THREE.SphereGeometry (2,16,16);
var material5A = new THREE.MeshLambertMaterial({color:0x000000, side: THREE.DoubleSide});
var mesh5A = new THREE.Mesh(geometry5A,material5A);
//scene.add(mesh5A);
mesh5A.position.set(-0.7,3,1.3);
//mesh5A.rotation.set(0,0,0.785);
mesh5A.scale.set(0.4,0.4,0.4);

//esfera ojo 2
var geometry6A = new THREE.SphereGeometry (2,16,16);
var material6A = new THREE.MeshLambertMaterial({color:0x000000, side: THREE.DoubleSide});
var mesh6A = new THREE.Mesh(geometry6A,material6A);
//scene.add(mesh6A);
mesh6A.position.set(0.7,3,1.3);
//mesh6A.rotation.set(0,0,0.785);
mesh6A.scale.set(0.4,0.4,0.4);

//cubos redondos representan la boca 

var geometry7A = new RoundedBoxGeometry(1,2,1,10,0.5);
var material7A = new THREE.MeshLambertMaterial({color:0x000000, side: THREE.DoubleSide});
var mesh7A = new THREE.Mesh(geometry7A,material7A);
//scene.add(mesh7A);
mesh7A.position.set(-1,1,2);
mesh7A.rotation.set(0,0,-2.7);
mesh7A.scale.set(0.5,0.5,0.5);

var mesh8A = mesh7A.clone();
//scene.add(mesh8A);
mesh8A.position.set(-0.3,1,2.3);
mesh8A.rotation.set(0,0,3.3);

var mesh9A = mesh8A.clone();
//scene.add(mesh9A);
mesh9A.position.set(0.3,1,2.3);
mesh9A.rotation.set(0,0,-3.3);

var mesh10A = mesh7A.clone();
//scene.add(mesh10A);
mesh10A.position.set(1,1,2);
mesh10A.rotation.set(0,0,2.7);

const ESC04=new THREE.Group();
ESC04.add(mesh1A,mesh2A,mesh3A,mesh4A,mesh5A,mesh6A,mesh7A,mesh8A,
    mesh9A,mesh10A);
ESC04.position.set(x,y,z);

return ESC04;

}