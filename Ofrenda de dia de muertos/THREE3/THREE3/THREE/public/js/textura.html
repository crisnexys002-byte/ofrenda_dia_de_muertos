<!DOCTYPE html> 
<html lang="en"> 
<head> 
    <title>textura</title>
</head>
<body>
    
<canvas id="myCanvas">
    <!--El elemento HTML canvas se puede utilizar para dibujar gráficos a través de 
        secuencias de comandos (por lo general JavaScript ).-->
</canvas>

<!-- Aquí va todo el código de three.js -->
<!-- script type="importmap" importa las librerías necesarias para three.js-->

<script type="importmap"> 
    {
        "imports":{
            "three": "./js/three.module.js",
            "three/OrbitControls": "./js/OrbitControls.js"
        }
}
</script>
<script type="module"> 

//🗃️🗃️ Mandar llamar a la librería
    import * as THREE from 'three'; 
    import {OrbitControls} from 'three/OrbitControls';
    console.log(OrbitControls);
    
    import {TextGeometry} from"./js/TextGeometry.js";
    import {FontLoader} from"./js/FontLoader.js";

//🕹️🕹️ Renderer - Realiza una conexión entre el código y el canvas
    var renderer = new THREE.WebGLRenderer({
    canvas: document.getElementById('myCanvas'), antialias: true,
    });
    renderer.setPixelRatio(window.decivePixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x616161);


// 🎬 Creando nueva escena - Es el espacio donde se colocan los objetos
    var scene = new THREE.Scene();

//🎥🎥 Agregar una cámara de perspectiva
    var camera = new THREE.PerspectiveCamera(70,window.innerWidth / window.innerHeight,0.1,2000
      );
    scene.add(camera);

    //Settings de la cámara
    camera.position.set(0, 4, 25);

    // Añadiendo los OrbitControls
    var controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    //Plano
    var geometry01 = new THREE .BoxGeometry(80,0.5,80);
    var material01 = new THREE .MeshLambertMaterial({
    color: 0xFFFFFFF, side: THREE. DoubleSide
    });
    var mesh01 = new THREE .Mesh(geometry01,material01);
    scene.add(mesh01);

// Espacio para colocar los objetos
//cubo1    
var geometry01=new THREE.BoxGeometry(8,8,8);
var texture=new THREE.TextureLoader().load("./assets/warden.jpg");
var material=new THREE.MeshLambertMaterial({map:texture});
var mesh01=new THREE.Mesh(geometry01,material);
scene.add(mesh01);      
mesh01.position.set(0,4,0);
mesh01.castShadow=true;

//cubo2    
var geometry02=new THREE.BoxGeometry(8,8,8);
var texture2=new THREE.TextureLoader().load("./assets/creeper.jpg");
//repetir la textura en x
texture2.wrapsS=THREE.RepeattWrapping;
//repetir la textura en y 
texture2.wrapsT=THREE.RepeattWrapping;
//se repite en la figura set (x,y)
texture2.repeat.set(1,1);
var material=new THREE.MeshLambertMaterial({map:texture2});
var mesh02=new THREE.Mesh(geometry02,material);
scene.add(mesh02);      
mesh02.position.set(19,4,0);
mesh02.castShadow=true;

//cubo3    
var geometry03=new THREE.BoxGeometry(8,8,8);
var texture3=new THREE.TextureLoader().load("./assets/minecraftlogo.jpg");
//rotar la textura en la figura
texture3.totation=0.75;
//trasladar la textura en la figura
texture3.offset.x=0;
texture3.offset.y=0;
var material=new THREE.MeshLambertMaterial({map:texture3});
var mesh03=new THREE.Mesh(geometry03,material);
scene.add(mesh03);      
mesh03.position.set(-19,4,0);
mesh03.castShadow=true;

    //Sombras
    renderer.shadowMap.enabled=true;
    renderer.shadowMap.type=THREE.PCFShadowMap;
    var light=new THREE.DirectionalLight(0xffffff,1.5);
    light.position.set(0,25,40);
    /*light.target.position.set(0,5,0)//cuando hay sombra
    light.castShadow=true;
    light.shadow.bias=0.01;
    light.shadow.mapSize.width=512*3;
    light.shadow.mapSize.height=512*3;*/

    /*light.shadow.camera.top=25;
    light.shadow.camera.right=25;
    light.shadow.camera.left=-25;
    light.shadow.camera.bottom=-25;
    light.shadow.camera.visible.true;*/

    /*var directionalHelper=new THREE.CameraHelper(light.shadow.camera);
    scene.add(directionalHelper);*/

    scene.add(light);
//Background
/*var loader=new THREE.TextureLoades();
var bgTexture=loader.load ('back00.jpg');
scene.background=bgTexture;*/
//🎰🎰Rendering y animación
    requestAnimationFrame(render);
    function render() {

    //🪄🪄 Animación - 

    //🎮🎮Actualización del OrbitControls para generar la suavidad de movimiento
    controls.update();

    //Llamado para renderizar y volver a llamar a la misma función (render)
    renderer.render(scene, camera);
    requestAnimationFrame(render);
    }
</script>
</body>
</html>