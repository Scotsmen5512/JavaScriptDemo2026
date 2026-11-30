import { Engine } from "@babylonjs/core";
import createStartScene from "./createStartScene";
import {createCharacterController} from "./createCharacterController";
import createRunScene from "./createRunScene";
import { gui } from "./gui";
import { setupCollisions } from "./collisions";
import type { SceneData } from "./interfaces";
//import { ShowInspector } from "@babylonjs/inspector";
import './main.css';

const CanvasName = "renderCanvas";

const sceneContainer = document.getElementById("scene-container");
if (!sceneContainer) {
    throw new Error('Missing "#scene-container" element');
}

const canvas = document.createElement("canvas");
canvas.id = CanvasName;
canvas.width = 1200;   // Set internal resolution
canvas.height = 800;

canvas.classList.add("background-canvas");
sceneContainer.appendChild(canvas);

let eng = new Engine(canvas, true, {}, true);

async function main() {
    const startScene = await createStartScene(eng);
    createCharacterController(startScene);
    setupCollisions(startScene);
    gui(startScene);
    createRunScene(startScene);

  eng.runRenderLoop(() => {
    startScene.scene.render();
  });
}

void main();