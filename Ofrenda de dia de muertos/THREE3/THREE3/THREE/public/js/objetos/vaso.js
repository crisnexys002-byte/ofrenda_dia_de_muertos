
 

    
  
import * as THREE from 'three';

export default function E01({ x, y, z }) {



//Anillo plano contorno del vaso 
var geometry1A = new THREE.RingGeometry(0.4, 0.6, 64);
var material1A = new THREE.MeshStandardMaterial({
  color: 0xc0c0c0,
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
var material3A = new THREE.MeshStandardMaterial({color: 0xd3d3d3, side: THREE.DoubleSide});
var cilindro = new THREE.Mesh(geometry3A, material3A);
cilindro.position.set(0, 0., 0); 
//scene.add(cilindro);

const ESC01 = new THREE.Group();
ESC01.add(anilloPlano,circuloPlano,cilindro);
ESC01.position.set(x,y,z);


return ESC01;
}






