import {
  Engine,
  Scene,
  ArcRotateCamera,
  Vector3,
  Color3,
  HemisphericLight,
  DirectionalLight,
  PointLight,
  SpotLight,
  MeshBuilder,
  Mesh,
  PBRMaterial,
  RectAreaLight,
  StandardMaterial,
  ShadowGenerator,
  Texture,
  TransformNode,
} from "@babylonjs/core";

function createBox(scene: Scene) {
  const box = MeshBuilder.CreateBox("box", { size: 1 }, scene);
  box.position.set(-1.5, 0.501, 0);

  const material = new StandardMaterial("boxMaterial", scene);
  material.diffuseTexture = new Texture("./assets/bloc.jpg", scene);
  material.specularColor = new Color3(0.12, 0.12, 0.12);
  box.material = material;

  return box;
}

function createHemisphericLight(scene: Scene) {
  const light = new HemisphericLight("light", new Vector3(0, 1, 0), scene);
  light.intensity = 0.3;
  light.diffuse = new Color3(1, 0, 0);
  light.specular = new Color3(0, 1, 0);
  light.groundColor = new Color3(0, 1, 0);

  return light;
}

function createDirectionalLight(scene: Scene) {
  const light = new DirectionalLight("light", new Vector3(0.5, -0.5, 0.2), scene);
  light.position = new Vector3(20, 40, 10);
  light.intensity = 0.7;
  light.diffuse = new Color3(0.6, 0, 0);
  light.specular = new Color3(0, 0.7, 0.3);

  return light;
}

function createPointLight(scene: Scene) {
  const light = new PointLight("light", new Vector3(-2.5, 0.2, 0.5), scene);
  light.intensity = 0.5;
  light.diffuse = new Color3(0.5, 1, 1);
  light.specular = new Color3(0.8, 1, 1);

  return light;
}

function createSpotLight(scene: Scene) {
  const light = new SpotLight(
    "light",
    new Vector3(2, 1, -3),
    new Vector3(0, -2, 3),
    Math.PI / 3,
    20,
    scene,
  );
  light.intensity = 1;
  light.diffuse = new Color3(1, 0, 0);
  light.specular = new Color3(0, 1, 0);

  return light;
}

function createRectAreaLight(scene: Scene) {
  const lightRoot = new TransformNode("areaLightRoot", scene);
  const light = new RectAreaLight("areaLight", Vector3.Zero(), 3, 3, scene);
  const plane = MeshBuilder.CreatePlane("debugLight", { size: 3 }, scene);

  light.parent = lightRoot;
  plane.parent = lightRoot;

  light.intensity = 20;
  light.diffuse = new Color3(0.7, 0.7, 1);
  light.specular = new Color3(0.1, 0.3, 1);

  const planeMaterial = new StandardMaterial("debugLightMat", scene);
  planeMaterial.emissiveColor = light.diffuse.clone();
  planeMaterial.backFaceCulling = false;
  plane.material = planeMaterial;

  lightRoot.position.set(0, 5, -5);
  lightRoot.lookAt(Vector3.Zero());
  lightRoot.rotate(Vector3.Up(), Math.PI);

  return light;
}

function createShadows(light: DirectionalLight, sphere: Mesh, box: Mesh) {
  const shadower = new ShadowGenerator(1024, light);
  shadower.addShadowCaster(sphere);
  shadower.addShadowCaster(box);

  shadower.setDarkness(0.2);
  shadower.useBlurExponentialShadowMap = true;
  shadower.blurScale = 4;
  shadower.blurBoxOffset = 1;
  shadower.useKernelBlur = true;
  shadower.blurKernel = 64;
  shadower.bias = 0;

  return shadower;
}

function createSphere(scene: Scene) {
  const sphere = MeshBuilder.CreateSphere(
    "sphere",
    { diameter: 2, segments: 32 },
    scene,
  );
  sphere.position.y = 2;

  const material = new PBRMaterial("sphereMat", scene);
  material.metallic = 0;
  material.roughness = 0.2;
  material.albedoColor = Color3.White();
  sphere.material = material;

  return sphere;
}

function createGround(scene: Scene) {
  const ground = MeshBuilder.CreateGround("ground", { width: 6, height: 6 }, scene);

  const material = new PBRMaterial("groundMaterial", scene);
  material.backFaceCulling = false;
  material.roughness = 0.8;
  ground.material = material;
  ground.receiveShadows = true;

  return ground;
}

function createArcRotateCamera(scene: Scene) {
  const camera = new ArcRotateCamera(
    "camera1",
    -Math.PI / 2,
    Math.PI / 2.5,
    10,
    Vector3.Zero(),
    scene,
  );
  camera.attachControl(true);

  return camera;
}

export function createStartScene(engine: Engine) {
  const scene = new Scene(engine);

  const box = createBox(scene);
  createHemisphericLight(scene);
  createPointLight(scene);
  createSpotLight(scene);
  const directionalLight = createDirectionalLight(scene);
  createRectAreaLight(scene);

  const sphere = createSphere(scene);
  createGround(scene);
  createArcRotateCamera(scene);
  createShadows(directionalLight, sphere, box);

  scene.onBeforeRenderObservable.add(() => {
    box.rotation.y += 0.45 * (engine.getDeltaTime() / 1000);
  });

  return scene;
}