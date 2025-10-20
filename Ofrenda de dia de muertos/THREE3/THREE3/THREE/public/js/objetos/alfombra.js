import * as THREE from 'three';

export default function E03({x,y,z}){
  

// Espacio para colocar los objetos

//BASE

var geometry01 = new THREE.BoxGeometry (10,0.09,5);
var texture = new THREE.TextureLoader().load("./assets/presentacion.jpeg");
var material01 = new THREE.MeshLambertMaterial({map:texture});
var mesh01 = new THREE.Mesh(geometry01,material01);
//scene.add(mesh01);
mesh01.position.set(5,3,0);


//Imagen de la alfombra 
var geometry = new THREE.PlaneGeometry(10, 5); 
var texture = new THREE.TextureLoader().load("./assets/presentacion.jpeg");
var material = new THREE.MeshLambertMaterial({map:texture});
var mesh1A = new THREE.Mesh(geometry, material);
//scene.add(mesh1A);
mesh1A.rotation.set(1.57,0,0);
mesh1A.position.set(5,3.048,0);

const ESC03=new THREE.Group();
ESC03.add(mesh1A,mesh01);
ESC03.position.set(x,y,z);

return ESC03;

}