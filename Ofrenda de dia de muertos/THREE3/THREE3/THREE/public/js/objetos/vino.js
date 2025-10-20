import * as THREE from 'three';

export default function E16({x,y,z}){

//vino
//base
var geometry04=new THREE.CylinderGeometry(3,3,7,16);
var material02=new THREE.MeshBasicMaterial({color:0x800000, side: THREE.DoubleSide});
var mesh02=new THREE.Mesh(geometry04,material02);
//scene.add(mesh02);
mesh02.position.set(4,4,0);
//parte superior redondo
var geometry04=new THREE.SphereGeometry(3,19,19);
var material03=new THREE.MeshBasicMaterial({color:0x800000, side: THREE.DoubleSide});
var mesh03=new THREE.Mesh(geometry04,material03);
//scene.add(mesh03);
mesh03.position.set(4,7,0);
//boca
var geometry04=new THREE.CylinderGeometry(1,1,4,16);
var material04=new THREE.MeshBasicMaterial({color:0x800000, side: THREE.DoubleSide});
var mesh04=new THREE.Mesh(geometry04,material04);
//scene.add(mesh04);
mesh04.position.set(4,10,0);


const ESC016=new THREE.Group();
ESC016.add(mesh02,mesh03,mesh04);
ESC016.position.set(x,y,z);

return ESC016;

}