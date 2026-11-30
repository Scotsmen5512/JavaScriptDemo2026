import { Color3, Color4 } from "@babylonjs/core";
import {
  AdvancedDynamicTexture,
  Button,
  Control,
  Rectangle,
  StackPanel,
  TextBlock,
} from "@babylonjs/gui/2D";
import type { SceneData } from "./interfaces";

const panelColour = "#2d0e49";
const borderColour = "#775a91";
const accentColour = "#8fd2e7";
const textColour = "#f8f6e9";

const collisionLabels = ["Collider", "Hit object", "Impact X", "Impact Z"];
const collisionRows: TextBlock[] = [];

function createPanel(name: string, height: string) {
  const panel = new Rectangle(name);
  panel.width = "210px";
  panel.height = height;
  panel.cornerRadius = 14;
  panel.thickness = 1;
  panel.color = borderColour;
  panel.background = panelColour;

  const content = new StackPanel(`${name}Content`);
  content.width = "182px";
  panel.addControl(content);

  return { panel, content };
}

function createLabel(name: string, value: string, isHeading = false) {
  const label = new TextBlock(name, value);
  label.height = isHeading ? "26px" : "20px";
  label.fontFamily = "Inter, Segoe UI, sans-serif";
  label.fontSize = isHeading ? 16 : 13;
  label.fontWeight = isHeading ? "bold" : "normal";
  label.color = isHeading ? accentColour : textColour;
  label.textHorizontalAlignment = Control.HORIZONTAL_ALIGNMENT_LEFT;
  label.isHitTestVisible = false;

  return label;
}

export function gui(sceneData: SceneData): void {
  const { scene, light } = sceneData;
  const ui = AdvancedDynamicTexture.CreateFullscreenUI("myUI", true, scene);

  const controls = createPanel("sceneControls", "94px");
  controls.panel.horizontalAlignment = Control.HORIZONTAL_ALIGNMENT_RIGHT;
  controls.panel.verticalAlignment = Control.VERTICAL_ALIGNMENT_TOP;
  controls.panel.left = "-14px";
  controls.panel.top = "14px";
  controls.content.addControl(createLabel("controlsTitle", "Scene Controls", true));

  const duskButton = Button.CreateSimpleButton("duskButton", "Dusk Mode: Off");
  duskButton.width = "182px";
  duskButton.height = "36px";
  duskButton.cornerRadius = 8;
  duskButton.thickness = 1;
  duskButton.color = accentColour;
  duskButton.background = "#1d0b30";
  duskButton.fontSize = 14;
  duskButton.isPointerBlocker = true;
  controls.content.addControl(duskButton);

  if (light) {
    const originalIntensity = light.intensity;
    const originalLightColour = light.diffuse.clone();
    const duskLightColour = new Color3(0.72, 0.78, 1);
    const originalBackdrop = scene.clearColor.clone();
    const duskBackdrop = new Color4(0.14, 0.07, 0.23, 1);
    let duskEnabled = false;

    duskButton.onPointerClickObservable.add(() => {
      duskEnabled = !duskEnabled;

      light.intensity = duskEnabled ? originalIntensity * 0.5 : originalIntensity;
      light.diffuse.copyFrom(duskEnabled ? duskLightColour : originalLightColour);
      scene.clearColor.copyFrom(duskEnabled ? duskBackdrop : originalBackdrop);
      duskButton.textBlock!.text = duskEnabled ? "Dusk Mode: On" : "Dusk Mode: Off";
      duskButton.background = duskEnabled ? "#472369" : "#1d0b30";
    });
  } else {
    duskButton.isEnabled = false;
    duskButton.textBlock!.text = "Dusk Mode unavailable";
  }

  const collisions = createPanel("lastCollision", "134px");
  collisions.panel.isHitTestVisible = false;
  collisions.panel.horizontalAlignment = Control.HORIZONTAL_ALIGNMENT_LEFT;
  collisions.panel.verticalAlignment = Control.VERTICAL_ALIGNMENT_BOTTOM;
  collisions.panel.left = "14px";
  collisions.panel.top = "-14px";
  collisions.content.addControl(createLabel("collisionTitle", "Last Collision", true));

  collisionRows.length = 0;
  collisionLabels.forEach((label, index) => {
    const row = createLabel(`collisionRow${index}`, `${label}: —`);
    collisionRows.push(row);
    collisions.content.addControl(row);
  });

  ui.addControl(controls.panel);
  ui.addControl(collisions.panel);
}

export function setText(newtext: string, index: number): void {
  const row = collisionRows[index - 1];

  if (row) {
    row.text = `${collisionLabels[index - 1]}: ${newtext}`;
  }
}