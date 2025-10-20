import * as THREE from 'three';

export default function E06({ x, y, z }) {



//BASE

var geometry01 = new THREE.BoxGeometry (80,0.5,80);
var material01 = new THREE.MeshLambertMaterial({color:0xff0000, side: THREE.DoubleSide});
var mesh01 = new THREE.Mesh(geometry01,material01);
//scene.add(mesh01);
mesh01.position.set(5,-5,0);


//Anillo plano contorno del vaso 
var geometry1A = new THREE.RingGeometry(0.4, 0.6, 64);
var material1A = new THREE.MeshStandardMaterial({
  color: 0xc0c0c0,
  side: THREE.DoubleSide,
});
var mesh1A = new THREE.Mesh(geometry1A, material1A);
mesh1A.position.set(0, 0.76, 0); 
mesh1A.rotation.set(4.71, 0, 0); 
//scene.add(mesh1A);

//circuloplano el agua
var geometry2A = new THREE.CircleGeometry(1, 64); 
var texture = new THREE.TextureLoader().load("./assets/claro.jpg");
var material2A = new THREE.MeshLambertMaterial({map:texture});
var mesh2A = new THREE.Mesh(geometry2A, material2A);
mesh2A.rotation.set(4.71, 0, 0);
mesh2A.position.set(0, 0.77, 0); 
mesh2A.scale.set(0.5, 0.5, 0.5); 
//scene.add(mesh2A);

// cilindro forma del vaso
var geometry3A = new THREE.CylinderGeometry(0.6, 0.2, 1.1, 64, 1,); 
var material3A = new THREE.MeshStandardMaterial({color: 0xE1AD01 , side: THREE.DoubleSide});
var mesh3A = new THREE.Mesh(geometry3A, material3A);
mesh3A.position.set(0, 0.2, 0); 
//scene.add(mesh3A);

// cilindro forma del vaso
var geometry4A = new THREE.CylinderGeometry(0.2, 0.2, 2.3, 64, 1,); 
var material4A = new THREE.MeshStandardMaterial({color: 0xE1AD01, side: THREE.DoubleSide});
var mesh4A = new THREE.Mesh(geometry4A, material4A);
mesh4A.position.set(0, -1, 0); 
//scene.add(mesh4A);

// cilindro forma del vaso
var geometry5A = new THREE.CylinderGeometry(0.6, 0.6, 0.09, 64, 1,); 
var material5A = new THREE.MeshStandardMaterial({color: 0xA67B5B, side: THREE.DoubleSide});
var mesh5A = new THREE.Mesh(geometry5A, material5A);
mesh5A.position.set(0, -2.2, 0); 
//scene.add(mesh5A);

//anillo para sujetar copa
var geometry6A = new THREE.TorusGeometry(1,0.3,15,100);
var material6A = new THREE.MeshStandardMaterial({color: 0xE1AD01, side: THREE.DoubleSide});
var mesh6A = new THREE.Mesh(geometry6A, material6A);
mesh6A.position.set(-0.34, -1.2, 0); 
//scene.add(mesh6A);
mesh6A.scale.set(0.37,0.37, 0.37); 

const ESC06 = new THREE.Group();
ESC06.add(mesh1A, mesh2A, mesh3A, mesh4A, mesh5A, mesh6A);
ESC06.position.set(x,y,z);


return ESC06;

}









