import * as THREE from 'three';

export default function E07({x,y,z}){

//OBJETOS 2D 

//Faro
//soporte
var geometry04=new THREE.CylinderGeometry(5,5,2,16);
var material04=new THREE.MeshBasicMaterial({color:0x808080, side: THREE.DoubleSide});
var mesh09=new THREE.Mesh(geometry04,material04);
//scene.add(mesh09);
mesh09.position.set(0,4,-17);
//cuerpo
var geometry04=new THREE.CylinderGeometry(2,2,30,16);
var material04=new THREE.MeshBasicMaterial({color:0x808080, side: THREE.DoubleSide});
var mesh09=new THREE.Mesh(geometry04,material04);
//scene.add(mesh09);
mesh09.position.set(0,20,-17);
//Foco
var geometry04=new THREE.SphereGeometry(3,18,13);
var material04=new THREE.MeshBasicMaterial({color:0x7FFF00, side: THREE.DoubleSide});
var mesh07=new THREE.Mesh(geometry04,material04);
//scene.add(mesh07);
mesh07.position.set(0,35,-17);

//cono
var geometry04=new THREE.ConeGeometry(5,5,18,8);
var material04=new THREE.MeshBasicMaterial({color:0x808080, side: THREE.DoubleSide});
var mesh016=new THREE.Mesh(geometry04,material04);
//scene.add(mesh016);
mesh016.position.set(0,40,-17);

const ESC07=new THREE.Group();
ESC07.add(mesh09,mesh07, mesh016);
ESC07.position.set(x,y,z);


return ESC07;

}