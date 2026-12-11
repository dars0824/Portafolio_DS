import type { PerspectiveCamera, Points, Scene, WebGLRenderer } from 'three';

export interface IntroSceneRuntime {
  renderer: WebGLRenderer;
  scene: Scene;
  camera: PerspectiveCamera;
  particles: Points;
  frameId: number;
}
