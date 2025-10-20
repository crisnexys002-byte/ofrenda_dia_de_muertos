
import * as THREE from 'three';

export default function E13({x,y,z}){

//PAN MUERTO
//medio superior
var geometry04=new THREE.SphereGeometry(2,14,19);
var material03=new THREE.MeshBasicMaterial({color:0xD2691E, side: THREE.DoubleSide});
var mesh05=new THREE.Mesh(geometry04,material03);
//scene.add(mesh05);
mesh05.position.set(4,6,0);
//medio inferior
var geometry04=new THREE.CylinderGeometry(2,2,2,19);
var material02=new THREE.MeshBasicMaterial({color:0xD2691E, side: THREE.DoubleSide});
var mesh06=new THREE.Mesh(geometry04,material02);
//scene.add(mesh06);
mesh06.position.set(4,5,0);

const ESC013=new THREE.Group();
ESC013.add(mesh05,mesh06);
ESC013.position.set(x,y,z);

return ESC013;

}