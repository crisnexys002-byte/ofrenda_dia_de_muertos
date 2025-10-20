import * as THREE from 'three';

export default function E02({x,y,z}){

//BASE

var geometry01 = new THREE.BoxGeometry (80,0.5,80);
var material01 = new THREE.MeshLambertMaterial({color:0xff0000, side: THREE.DoubleSide});
var mesh01 = new THREE.Mesh(geometry01,material01);
//scene.add(mesh01);
mesh01.position.set(5,-5,0);


//Anillo plano contorno del vaso 
var geometry1A = new THREE.RingGeometry(0.4, 0.6, 64);
var material1A = new THREE.MeshStandardMaterial({
  color: 0xffd700,
  side: THREE.DoubleSide,
});
var anilloPlano = new THREE.Mesh(geometry1A, material1A);
anilloPlano.position.set(0, 0.76, 0); 
anilloPlano.rotation.set(4.71, 0, 0); 
//scene.add(anilloPlano);

//circuloplano el agua
var geometry2A = new THREE.CircleGeometry(1, 64); 
var texture = new THREE.TextureLoader().load("./assets/agua.jpg");
var material2A = new THREE.MeshLambertMaterial({map:texture});
var circuloPlano = new THREE.Mesh(geometry2A, material2A);
circuloPlano.rotation.set(4.71, 0, 0);
circuloPlano.position.set(0, 0.77, 0); 
circuloPlano.scale.set(0.5, 0.5, 0.5); 
//scene.add(circuloPlano);

// cilindro forma del vaso
var geometry3A = new THREE.CylinderGeometry(0.6, 0.6, 1.5, 64, 1,); 
var material3A = new THREE.MeshStandardMaterial({color: 0xf5c6aa, side: THREE.DoubleSide});
var cilindro = new THREE.Mesh(geometry3A, material3A);
cilindro.position.set(0, 0., 0); 
//scene.add(cilindro);


//cono representa el fuego
var geometry4A = new THREE.ConeGeometry (2,4,8);
var material4A = new THREE.MeshLambertMaterial({color: 0xFFF52D, side: THREE.DoubleSide});
var cono = new THREE.Mesh(geometry4A,material4A);
//scene.add(cono);
cono.position.set(0,0.9,0);
//cono.rotation.set(0,0,0.785);
cono.scale.set(0.1,0.3,0.1);




const ESC02=new THREE.Group();
ESC02.add(anilloPlano, cilindro, cono);
ESC02.position.set(x,y,z);

return ESC02;

}