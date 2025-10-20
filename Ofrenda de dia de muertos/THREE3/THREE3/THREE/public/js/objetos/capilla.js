import * as THREE from 'three';

export default function E05({x,y,z}){
//OBJETOS 2D 
//suelo
var geometry04=new THREE.BoxGeometry(850,7,850,4);
var material04=new THREE.MeshBasicMaterial({color:0x8B4513, side: THREE.DoubleSide});
var mesh06=new THREE.Mesh(geometry04,material04);
//scene.add(mesh06);
mesh06.position.set(0,4,0);
//Paredes
//Pared1
var geometry04=new THREE.BoxGeometry(850,850,40,9);
var material04=new THREE.MeshBasicMaterial({color:0xFFE4B5, side: THREE.DoubleSide});
var mesh06=new THREE.Mesh(geometry04,material04);
//scene.add(mesh06);
mesh06.position.set(0,420,-446);
//Pared2
var geometry04=new THREE.BoxGeometry(40,850,850,9);
var material04=new THREE.MeshBasicMaterial({color:0xFFE4B5, side: THREE.DoubleSide});
var mesh06=new THREE.Mesh(geometry04,material04);
//scene.add(mesh06);
mesh06.position.set(410,420,0);
//Pared3
var geometry04=new THREE.BoxGeometry(850,850,40,9);
var material04=new THREE.MeshBasicMaterial({color:0xFFE4B5, side: THREE.DoubleSide});
var mesh06=new THREE.Mesh(geometry04,material04);
//scene.add(mesh06);
mesh06.position.set(0,420,446);
//Pared4
var geometry04=new THREE.BoxGeometry(40,600,850,9);
var material04=new THREE.MeshBasicMaterial({color:0xFFE4B5, side: THREE.DoubleSide});
var mesh06=new THREE.Mesh(geometry04,material04);
//scene.add(mesh06);
mesh06.position.set(-410,540,0);
//Pared4.1
var geometry04=new THREE.BoxGeometry(40,230,250.5,9);
var material04=new THREE.MeshBasicMaterial({color:0xFFE4B5, side: THREE.DoubleSide});
var mesh06=new THREE.Mesh(geometry04,material04);
//scene.add(mesh06);
mesh06.position.set(-410,125,-307);
//Pared4.2
var geometry04=new THREE.BoxGeometry(40,230,250.5,9);
var material04=new THREE.MeshBasicMaterial({color:0xFFE4B5, side: THREE.DoubleSide});
var mesh06=new THREE.Mesh(geometry04,material04);
//scene.add(mesh06);
mesh06.position.set(-410,125,307);
mesh06.castShadow=true;
//TECHO
var geometry04=new THREE.BoxGeometry(780,30,850);
var material04=new THREE.MeshBasicMaterial({color:0xFFE4B5, side: THREE.DoubleSide});
var mesh06=new THREE.Mesh(geometry04,material04);
//scene.add(mesh06);
mesh06.position.set(0,830,0);
//Minipared
var geometry04=new THREE.BoxGeometry(90,200,250,9);
var material04=new THREE.MeshBasicMaterial({color:0xFFE4B5, side: THREE.DoubleSide});
var mesh06=new THREE.Mesh(geometry04,material04);
//scene.add(mesh06);
mesh06.position.set(-380,940,0);
//Minipared SOPORTE 1
var geometry04=new THREE.BoxGeometry(90,200,125,9);
var material04=new THREE.MeshBasicMaterial({color:0xFFE4B5, side: THREE.DoubleSide});
var mesh06=new THREE.Mesh(geometry04,material04);
//scene.add(mesh06);
mesh06.position.set(-380,940,188);
//Minipared SOPORTE 2
var geometry04=new THREE.BoxGeometry(90,200,125,9);
var material04=new THREE.MeshBasicMaterial({color:0xFFE4B5, side: THREE.DoubleSide});
var mesh06=new THREE.Mesh(geometry04,material04);
//scene.add(mesh06);
mesh06.position.set(-380,940,-188);

//PUERTA 1
var geometry04=new THREE.BoxGeometry(50,240,180,9);
var material04=new THREE.MeshBasicMaterial({color:0xA0522D, side: THREE.DoubleSide});
var mesh06=new THREE.Mesh(geometry04,material04);
//scene.add(mesh06);
mesh06.position.set(-380,120,-90);

//PUERTA 2
var geometry04=new THREE.BoxGeometry(50,240,180,9);
var material04=new THREE.MeshBasicMaterial({color:0xA0522D, side: THREE.DoubleSide});
var mesh06=new THREE.Mesh(geometry04,material04);
//scene.add(mesh06);
mesh06.position.set(-380,120,90);


//CRUZ
var geometry04=new THREE.BoxGeometry(50,250,50,490);
var material04=new THREE.MeshBasicMaterial({color:0xB22222, side: THREE.DoubleSide});
var mesh06=new THREE.Mesh(geometry04,material04);
//scene.add(mesh06);
mesh06.position.set(-380,1150,0);

//CRUZ parte 2
var geometry04=new THREE.BoxGeometry(50,50,230,490);
var material04=new THREE.MeshBasicMaterial({color:0xB22222, side: THREE.DoubleSide});
var mesh06=new THREE.Mesh(geometry04,material04);
//scene.add(mesh06);
mesh06.position.set(-380,1200,0);

const ESC05=new THREE.Group();
ESC05.add(mesh06);
ESC05.position.set(x,y,z);

return ESC05;

}