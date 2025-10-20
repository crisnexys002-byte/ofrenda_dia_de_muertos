import * as THREE from 'three';

export default function E11({x,y,z}){
//OBJETOS 2D 

//Objetos 
//Mesa 1
var geometry04=new THREE.BoxGeometry(90,7,52,4,12,20);
var material04=new THREE.MeshBasicMaterial({color:0x8B4513, side: THREE.DoubleSide});
var mesh06=new THREE.Mesh(geometry04,material04);
//scene.add(mesh06);
mesh06.position.set(0,4,-16);
//Mesa 2
var geometry04=new THREE.BoxGeometry(90,7,38,4,12,20);
var material04=new THREE.MeshBasicMaterial({color:0xA0522D, side: THREE.DoubleSide});
var mesh06=new THREE.Mesh(geometry04,material04);
//scene.add(mesh06);
mesh06.position.set(0,11,-23);
//Mesa 3
var geometry04=new THREE.BoxGeometry(90,7,24);
var material04=new THREE.MeshBasicMaterial({color:0xCD853F, side: THREE.DoubleSide});
var mesh06=new THREE.Mesh(geometry04,material04);
//scene.add(mesh06);
mesh06.position.set(0,18,-30);
//soporte 1 enfrente
var geometry04=new THREE.CylinderGeometry(2,2,48,16);
var material04=new THREE.MeshBasicMaterial({color:0x800080, side: THREE.DoubleSide});
var mesh09=new THREE.Mesh(geometry04,material04);
//scene.add(mesh09);
mesh09.position.set(-42,26,3);
//soporte 2 enfrente
var geometry04=new THREE.CylinderGeometry(2,2,48,16);
var material04=new THREE.MeshBasicMaterial({color:0x800080, side: THREE.DoubleSide});
var mesh09=new THREE.Mesh(geometry04,material04);
//scene.add(mesh09);
mesh09.position.set(42,26,3);

//Pared atras
var geometry04=new THREE.BoxGeometry(90,49.5,5);
var material04=new THREE.MeshBasicMaterial({color:0xA52A2A, side: THREE.DoubleSide});
var mesh2=new THREE.Mesh(geometry04,material04);
//scene.add(mesh2);
mesh2.position.set(0,25,-44.5);
//cono 1
var geometry04=new THREE.ConeGeometry(5,5,18,8);
var material04=new THREE.MeshBasicMaterial({color:0xA52A2A, side: THREE.DoubleSide});
var mesh016=new THREE.Mesh(geometry04,material04);
//scene.add(mesh016);
mesh016.position.set(-38,54,4);
//cono 2
var geometry04=new THREE.ConeGeometry(5,5,18,8);
var material04=new THREE.MeshBasicMaterial({color:0xA52A2A, side: THREE.DoubleSide});
var mesh016=new THREE.Mesh(geometry04,material04);
//scene.add(mesh016);
mesh016.position.set(38,54,4);
//Techo
var geometry04=new THREE.BoxGeometry(90,2,60);
var material04=new THREE.MeshBasicMaterial({color:0xFFA500, side: THREE.DoubleSide});
var mesh1=new THREE.Mesh(geometry04,material04);
//scene.add(mesh1);
mesh1.position.set(0,50.5,-17);


const ESC011=new THREE.Group();
ESC011.add(mesh1,mesh2,mesh06,mesh09,mesh016);
ESC011.position.set(x,y,z);

return ESC011;

}