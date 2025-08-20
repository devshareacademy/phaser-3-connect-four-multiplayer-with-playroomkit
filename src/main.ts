/**
 * Main entry point for our web app, and is responsible for constructing and starting
 * our Phaser 3 game instance.
 */

import * as Phaser from 'phaser';
import { GameScene } from './scenes/game-scene';
import { PreLoadScene } from './scenes/preload-scene';
import { TitleScene } from './scenes/title-scene';
import { DemoScene } from './scenes/demo-scene';

const gameConfig: Phaser.Types.Core.GameConfig = {
  type: Phaser.CANVAS,
  pixelArt: true,
  scale: {
    parent: 'game-container',
    mode: Phaser.Scale.FIT,
    width: 896,
    height: 896,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    min: {
      width: 320,
      height: 320,
    },
    max: {
      width: 1024,
      height: 1024,
    },
  },
  backgroundColor: '#1F326E',
  scene: [PreLoadScene, TitleScene, DemoScene, GameScene],
};

window.onload = () => {
  new Phaser.Game(gameConfig);
};
