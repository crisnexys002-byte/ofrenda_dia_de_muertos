import * as THREE from 'three';

export default function E09({x,y,z}){

//FRUTA
//uva1
var geometry04=new THREE.SphereGeometry(1,19,9);
var material03=new THREE.MeshBasicMaterial({color:0x9400D3, side: THREE.DoubleSide});
var mesh05=new THREE.Mesh(geometry04,material03);
//scene.add(mesh05);
mesh05.position.set(4,7,0);
//uva2
var geometry04=new THREE.SphereGeometry(1,19,9);
var material03=new THREE.MeshBasicMaterial({color:0x9400D3, side: THREE.DoubleSide});
var mesh05=new THREE.Mesh(geometry04,material03);
//scene.add(mesh05);
mesh05.position.set(3,7,0);
//uva3
var geometry04=new THREE.SphereGeometry(1,19,9);
var material03=new THREE.MeshBasicMaterial({color:0x9400D3, side: THREE.DoubleSide});
var mesh05=new THREE.Mesh(geometry04,material03);
//scene.add(mesh05);
mesh05.position.set(5,7,0);
//uva4
var geometry04=new THREE.SphereGeometry(1,19,9);
var material03=new THREE.MeshBasicMaterial({color:0x9400D3, side: THREE.DoubleSide});
var mesh05=new THREE.Mesh(geometry04,material03);
//scene.add(mesh05);
mesh05.position.set(4,7,1);
//uva5
var geometry04=new THREE.SphereGeometry(1,19,9);
var material03=new THREE.MeshBasicMaterial({color:0x9400D3, side: THREE.DoubleSide});
var mesh05=new THREE.Mesh(geometry04,material03);
//scene.add(mesh05);
mesh05.position.set(4,7,-1);
//uva6
var geometry04=new THREE.SphereGeometry(1,19,9);
var material03=new THREE.MeshBasicMaterial({color:0x9400D3, side: THREE.DoubleSide});
var mesh05=new THREE.Mesh(geometry04,material03);
//scene.add(mesh05);
mesh05.position.set(3,8,1);
//uva7
var geometry04=new THREE.SphereGeometry(1,19,9);
var material03=new THREE.MeshBasicMaterial({color:0x9400D3, side: THREE.DoubleSide});
var mesh05=new THREE.Mesh(geometry04,material03);
//scene.add(mesh05);
mesh05.position.set(3,7,2);
//uva8
var geometry04=new THREE.SphereGeometry(1,19,9);
var material03=new THREE.MeshBasicMaterial({color:0x9400D3, side: THREE.DoubleSide});
var mesh05=new THREE.Mesh(geometry04,material03);
//scene.add(mesh05);
mesh05.position.set(4,7,2);
//ramita
var geometry04=new THREE.CylinderGeometry(1,1,2,16);
var material04=new THREE.MeshBasicMaterial({color:0x800000, side: THREE.DoubleSide});
var mesh04=new THREE.Mesh(geometry04,material04);
//scene.add(mesh04);
mesh04.position.set(4,8,0);


const ESC09=new THREE.Group();
ESC09.add(mesh05,mesh04);
ESC09.position.set(x,y,z);

return ESC09;

}