import type Phaser from 'phaser';

export interface GameDescriptor {
  id: string;
  title: string;
  objectiveIds: string[];
  horsBilan: boolean;
  sensitiveModule: boolean;
  sceneKey: string;
  sceneClass: typeof Phaser.Scene;
}

export class GameRegistry {
  private readonly games = new Map<string, GameDescriptor>();

  register(descriptor: GameDescriptor): void {
    if (this.games.has(descriptor.id)) {
      throw new Error(`Jeu déjà enregistré : ${descriptor.id}`);
    }
    this.games.set(descriptor.id, descriptor);
  }

  get(id: string): GameDescriptor | undefined {
    return this.games.get(id);
  }

  list(): GameDescriptor[] {
    return [...this.games.values()];
  }
}
